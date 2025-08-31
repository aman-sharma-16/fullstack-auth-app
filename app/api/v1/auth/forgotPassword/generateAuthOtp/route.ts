import { USER_model } from "@/database/models/userModel";
import { statusCode } from "@/constants/statusCodeInfo";
import { getAuthForgotPassSecretKey } from "@/utilities/jwtKeyProvider";
import { tokenGenerator } from "@/utilities/tokenGeneatorAndValidator";
import { userEmailSchema } from "@/zodValidationSchemas/userSignUpSchema";
import { NextRequest, NextResponse } from "next/server";
import { ZodIssue } from "zod";
import { randomInt } from "crypto";
import { connectDB } from "@/database/dbConnection";
import bcrypt from "bcryptjs";
import { verificationCodeSchema } from "@/zodValidationSchemas/userVerifySchema";
import { cookieOptions } from "@/utilities/apiUtils/cookieSecurity/cookieOptions";

export const POST = async (
  request: NextRequest
): Promise<
  NextResponse<{
    success: boolean;
    message: string | ZodIssue[];
    verificationCode?: string;
  }>
> => {
  const { email } = await request.json();

  try {
    await connectDB();
    const validatedEmail = userEmailSchema.safeParse(email);

    if (!validatedEmail.success) {
      return NextResponse.json(
        {
          success: false,
          message: validatedEmail.error.errors,
        },
        {
          status: statusCode.BAD_REQUEST,
        }
      );
    }

    const user = await USER_model.findOne({ email: email });

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "Email does not exists",
        },
        {
          status: statusCode.BAD_REQUEST,
        }
      );
    }

    if (user.nextOtpRequestTimeout > new Date()) {
      return NextResponse.json(
        {
          success: false,
          message: "Wait for 2 min before new otp request",
        },
        {
          status: statusCode.TOO_MANY_REQUEST,
        }
      );
    }

    // generating the verification code using crypto library
    const newVerificationCode = randomInt(10000, 99999).toString();
    const validatedVerificationCode = verificationCodeSchema.safeParse({
      verificationCode: newVerificationCode,
    });

    if (!validatedVerificationCode.success) {
      throw new Error(validatedVerificationCode.error.message);
    }
    const expiryTimeStamp = new Date(Date.now() + 10 * 60 * 1000);

    const salt = await bcrypt.genSalt(Number(process.env.BCRYPT_SALT));
    const hashedVerificationCode = await bcrypt.hash(
      validatedVerificationCode.data.verificationCode,
      salt
    );

    const nextOtpRequestTimeout = new Date(Date.now() + 2 * 60 * 1000);

    // saving the token in database
    user.forgotPasswordToken = hashedVerificationCode;
    user.forgotPasswordTokenExpiry = expiryTimeStamp;
    user.nextOtpRequestTimeout = nextOtpRequestTimeout;
    await user.save();

    const newAuthTokenInfo = await tokenGenerator({
      userId: user._id,
      username: user.username,
      otpSent: true,
      otpVerified: false,
      tokenExpirationTime: process.env.JWT_AUTH_EXPIRY as string,
      getSecretKey: getAuthForgotPassSecretKey,
    });

    if (!newAuthTokenInfo?.success) {
      console.log("Error occurred", newAuthTokenInfo?.message);
      throw new Error(`${newAuthTokenInfo?.message}`);
    }

    const newAuthToken = newAuthTokenInfo?.data as string;
    const response = NextResponse.json(
      {
        success: true,
        message: "Email found",
        // TODO : Remove below attribute when mail agent is implementd
        verificationCode: validatedVerificationCode.data.verificationCode,
      },
      {
        status: statusCode.OK,
      }
    );

    response.cookies.set(
      "auth-token",
      newAuthToken,
      cookieOptions({
        expires: 60 * 60 * 1000,
      })
    );

    return response;
  } catch (error: any) {
    if (error instanceof Error) {
      console.log("Error occured", error.message);
    }
    return NextResponse.json(
      {
        success: false,
        message: `Error occurred , ${error.message} (server error)`,
      },
      { status: statusCode.INTERNAL_SERVER_ERROR }
    );
  }
};
