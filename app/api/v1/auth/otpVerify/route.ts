import { USER_model } from "@/database/models/userModel";
import { statusCode } from "@/constants/statusCodeInfo";
import { getAuthSecretKey } from "@/utilities/jwtKeyProvider";
import { tokenGenerator } from "@/utilities/tokenGeneatorAndValidator";
import { verificationCodeSchema } from "@/zodValidationSchemas/userVerifySchema";
import { randomInt } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { ZodIssue } from "zod";
import bcrypt from "bcryptjs";
import { userAuthTokenChecker } from "@/utilities/apiUtils/tokenCheckers/userAuthTokenChecker";
import { cookieOptions } from "@/utilities/apiUtils/cookieSecurity/cookieOptions";

export const GET = async (
  request: NextRequest
): Promise<NextResponse<{
  success: boolean;
  message: string | ZodIssue[];
  verificationCode?: string;
}> | void> => {
  try {
    const tokenData = await userAuthTokenChecker(request);

    if (!tokenData.success) {
      return NextResponse.json(
        { success: tokenData.success, message: tokenData.message! },
        { status: tokenData.status }
      );
    }

    const user = await USER_model.findOne({
      _id: tokenData.payload?.userId,
    });

    if (!user) {
      console.log("Error occurred , User does not exists");
      return NextResponse.json(
        {
          success: false,
          message: "User does not exists",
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
    user.verifyToken = hashedVerificationCode;
    user.verifyTokenExpiry = expiryTimeStamp;
    (user.nextOtpRequestTimeout = nextOtpRequestTimeout), await user.save();

    // generating the auth-token
    const newAuthTokenInfo = await tokenGenerator({
      userId: user._id,
      username: user.username,
      tokenExpirationTime: process.env.JWT_AUTH_EXPIRY as string,
      getSecretKey: getAuthSecretKey,
    });

    if (!newAuthTokenInfo?.success) {
      throw new Error(
        `User need to be logged in ,  ${newAuthTokenInfo?.message}`
      );
    }

    const newAuthToken = newAuthTokenInfo?.data as string;
    const response = NextResponse.json(
      {
        success: true,
        message: "Verification code sent successfully",
        // FIXME : Use a mailing agent to send the verification code ,the below implementaion is just for demo purposes.
        verificationCode: validatedVerificationCode.data.verificationCode,
      },
      { status: statusCode.OK }
    );
    response.cookies.set(
      "auth-token",
      newAuthToken,
      cookieOptions({
        expires: 60 * 60 * 1000,
      })
    );

    // returns new NextResponse and frontend redirects to ("/login");
    return response;
  } catch (error: any) {
    if (error instanceof Error) {
      console.log("Error occurred : ", error.message);
    }
    return NextResponse.json(
      {
        success: false,
        message: `Error occured :, ${error.message} (server error)`,
        // TODO : use flag to indicated session expiration
      },
      { status: statusCode.INTERNAL_SERVER_ERROR }
    );
  }
};

export const POST = async (
  request: NextRequest
): Promise<
  NextResponse<{
    success: boolean;
    message: string | ZodIssue[];
  }>
> => {
  try {
    const tokenData = await userAuthTokenChecker(request);
    if (!tokenData.success) {
      return NextResponse.json(
        { success: tokenData.success, message: tokenData.message! },
        { status: tokenData.status }
      );
    }

    const user = await USER_model.findOne({
      _id: tokenData.payload?.userId,
    });

    const currentTimeStamp = new Date();

    if (user.verifyTokenExpiry <= currentTimeStamp) {
      console.log("Verification code expired");

      user.verifyToken = user.verifyTokenExpiry = undefined;
      await user.save();

      return NextResponse.json(
        {
          success: false,
          message: "Verification code expried",
        },
        {
          status: statusCode.BAD_REQUEST,
        }
      );
    }

    const { verificationCode } = await request.json();
    const validatedVerificationCode = verificationCodeSchema.safeParse({
      verificationCode: verificationCode,
    });

    if (!validatedVerificationCode.success) {
      return NextResponse.json(
        {
          success: false,
          message: validatedVerificationCode.error.errors,
        },
        { status: statusCode.BAD_REQUEST }
      );
    }

    const isValidCode = await bcrypt.compare(
      validatedVerificationCode.data.verificationCode,
      user.verifyToken
    );
    if (!isValidCode) {
      console.log("Wrong verification code");
      return NextResponse.json(
        {
          success: false,
          message: "Wrong verification code",
        },
        {
          status: statusCode.BAD_REQUEST,
        }
      );
    }
    user.verifyToken = user.verifyTokenExpiry = undefined;
    user.isVerified = true;
    await user.save();

    const response = NextResponse.json(
      {
        success: true,
        message: "User verfied successfully",
      },
      {
        status: statusCode.OK,
      }
    );
    response.cookies.delete("auth-token");
    return response;
  } catch (error: any) {
    if (error instanceof Error) {
      console.log("Error occurred", error.message);
    }
    return NextResponse.json(
      {
        success: false,
        message: `Error occurred :  ${error.message} (server error)`,
      },
      {
        status: statusCode.INTERNAL_SERVER_ERROR,
      }
    );
  }
};
