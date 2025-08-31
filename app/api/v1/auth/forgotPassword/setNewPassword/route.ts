import { statusCode } from "@/constants/statusCodeInfo";
import { NextRequest, NextResponse } from "next/server";
import { ZodIssue } from "zod";
import bcrypt from "bcryptjs";
import { USER_model } from "@/database/models/userModel";
import { forgetPasswordSchema } from "@/zodValidationSchemas/forgetPasswordSchema";
import { JWTPayload, JWTVerifyResult } from "jose";
import { verifyUserToken } from "@/utilities/tokenGeneatorAndValidator";
import { getAuthForgotPassSecretKey } from "@/utilities/jwtKeyProvider";
import { payloadProps } from "@/constants/typesConst";
//  implemented the auth token deletion after usage
export const POST = async (
  request: NextRequest
): Promise<
  NextResponse<{
    success: boolean;
    message: string | ZodIssue[];
  }>
> => {
  try {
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
          message: "User id is required but it's missing",
        },
        {
          status: statusCode.BAD_REQUEST,
        }
      );
    }

    if (!payload?.identifierCode) {
      console.log("Error occured : unauthorised access");
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized access",
        },
        {
          status: statusCode.UNAUTHORISED,
        }
      );
    }

    const user = await USER_model.findOne({ _id: payload?.userId });

    const currentTimeStamp = new Date();
    const isValidSecureCode = await bcrypt.compare(
      user.forgotPasswordToken,
      payload?.identifierCode as string
    );
    if (
      !isValidSecureCode ||
      user.forgotPasswordTokenExpiry <= currentTimeStamp
    ) {
      console.log("Unauthorised access");
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized access",
        },
        {
          status: statusCode.UNAUTHORISED,
        }
      );
    }
    
    const { newPassword, confirmPassword } = await request.json();

    const validatedPassword = forgetPasswordSchema.safeParse({
      newPassword,
      confirmPassword,
    });

    if (!validatedPassword.success) {
      console.log("Invalid Password");
      return NextResponse.json(
        {
          success: false,
          message: validatedPassword.error.errors,
        },
        {
          status: statusCode.BAD_REQUEST,
        }
      );
    }

    if (
      validatedPassword.data.newPassword !==
      validatedPassword.data.confirmPassword
    ) {
      console.log("Both passwords need to be same");
      return NextResponse.json(
        {
          success: false,
          message: "Both passwords need to be same",
        },
        {
          status: statusCode.UNPROCESSABLE_ENTITY,
        }
      );
    }

    // Hash the password before saving it to database
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(
      validatedPassword.data.newPassword,
      salt
    );

    if (!user) {
      console.log("User does not exists");
      return NextResponse.json(
        {
          success: false,
          message: "User does not exits.",
        },
        {
          status: statusCode.BAD_REQUEST,
        }
      );
    }

    user.forgotPasswordToken = user.forgotPasswordTokenExpiry = undefined;
    user.password = hashedPassword;
    await user.save();

    const response = NextResponse.json(
      {
        success: true,
        message: "Password changed successfully",
      },
      {
        status: statusCode.OK,
      }
    );
    response.cookies.delete("auth-token");
    return response;
  } catch (error: any) {
    if (error instanceof Error) {
      console.log("Error occured ", error.message);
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
