import { USER_model } from "@/database/models/userModel";
import { statusCode } from "@/constants/statusCodeInfo";
import { getAuthForgotPassSecretKey } from "@/utilities/jwtKeyProvider";
import {
  tokenGenerator,
  verifyUserToken,
} from "@/utilities/tokenGeneatorAndValidator";
import { verificationCodeSchema } from "@/zodValidationSchemas/userVerifySchema";
import { randomBytes } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { ZodIssue } from "zod";
import bcrypt from "bcryptjs";
import { JWTPayload, JWTVerifyResult } from "jose";
import { payloadProps } from "@/constants/typesConst";
import { cookieOptions } from "@/utilities/apiUtils/cookieSecurity/cookieOptions";

export const POST = async (
  request: NextRequest
): Promise<
  NextResponse<{
    success: boolean;
    message: string | ZodIssue[];
  }>
> => {
  try {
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

    const verifiedUser = await verifyUserToken({
      request: request,
      token_name: "auth-token",
      getSecretKey: getAuthForgotPassSecretKey,
    });

    if (!verifiedUser?.success) {
      return NextResponse.json(
        {
          success: false,
          message: "User session expired",
        },
        {
          status: statusCode.UNAUTHORISED,
        }
      );
    }

    const { payload } = verifiedUser?.data as JWTVerifyResult<
      JWTPayload & payloadProps
    >;

    if (!payload?.userId) {
      return NextResponse.json(
        {
          success: false,
          message: "User id is required but it's missing (middleware error)",
        },
        {
          status: statusCode.BAD_REQUEST,
        }
      );
    }

    const user = await USER_model.findOne({ _id: payload?.userId });
    const currentTimeStamp = new Date();

    if (user.forgotPasswordTokenExpiry <= currentTimeStamp) {
      console.log("Verification code expired");

      user.forgotPasswordToken =
        user.forgotPasswordTokenExpiry =
        user.nextOtpRequestTimeout =
          undefined;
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
    const isValidCode = await bcrypt.compare(
      validatedVerificationCode.data.verificationCode,
      user.forgotPasswordToken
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
    user.forgotPasswordToken = user.forgotPasswordTokenExpiry = undefined;
    await user.save();

    const secureCode = randomBytes(20).toString("hex");
    const salt = await bcrypt.genSalt(Number(process.env.BCRYPT_SALT));
    const hashedSecureCode = await bcrypt.hash(secureCode, salt);
    const newAuthTokenInfo = await tokenGenerator({
      userId: user._id,
      username: user.username,
      otpSent: true,
      otpVerified: true,
      identifierCode: hashedSecureCode,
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
        message: "User verfied successfully",
      },
      {
        status: statusCode.OK,
      }
    );

    user.forgotPasswordToken = secureCode;
    user.forgotPasswordTokenExpiry = new Date(Date.now() + 10 * 60 * 1000);
    await user.save();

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
      console.log("Error occurred", error.message);
    }
    return NextResponse.json(
      {
        success: false,
        message: `Error occurred , ${error.message} (server error)`,
      },
      {
        status: statusCode.INTERNAL_SERVER_ERROR,
      }
    );
  }
};
