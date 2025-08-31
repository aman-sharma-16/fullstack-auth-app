import { connectDB } from "@/database/dbConnection";
import { USER_model } from "@/database/models/userModel";
import { NextRequest, NextResponse } from "next/server";
import { tokenGenerator } from "@/utilities/tokenGeneatorAndValidator";
import { loginSchema } from "@/zodValidationSchemas/userLoginSchema";
import { userFetchDataSchema } from "@/zodValidationSchemas/userFetchSchema";
import { z, ZodIssue } from "zod";
import { statusCode } from "@/constants/statusCodeInfo";
import bcrypt from "bcryptjs";
import {
  getAdminSecretKey,
  getAuthSecretKey,
  getRefreshTokenSecretKey,
  getSessionSecretKey,
} from "@/utilities/jwtKeyProvider";
import { cookieOptions } from "@/utilities/apiUtils/cookieSecurity/cookieOptions";

export const POST = async (
  request: NextRequest
): Promise<
  | NextResponse<{
      success: boolean;
      message: string | ZodIssue[];
      verified?: boolean;
      payload?: z.infer<typeof userFetchDataSchema>;
    }>
  | NextResponse
> => {
  try {
    const { username, password } = await request.json();

    // Validating schema of the user for name and password
    const validatedUser = loginSchema.safeParse({
      username,
      password,
    });
    if (!validatedUser.success) {
      return NextResponse.json(
        {
          success: false,
          message: validatedUser.error.issues,
        },
        {
          status: statusCode.UNPROCESSABLE_ENTITY,
        }
      );
    }

    await connectDB();

    // admin access checking
    if (
      username === "admin" &&
      validatedUser.data.password === process.env.ADMIN_PASS
    ) {
      const salt = await bcrypt.genSalt(10);
      // make the secure code dynamic
      const hashedToken = await bcrypt.hash(
        process.env.ADMIN_TOKEN as string,
        salt
      );
      // generating the session token
      const newSessionTokenInfo = await tokenGenerator({
        userId: "admin",
        username: "admin",
        identifierCode: hashedToken, // make the secure code dynamic
        tokenExpirationTime: process.env.JWT_ADMIN_SESSION_EXPIRY as string,
        getSecretKey: getAdminSecretKey,
      });

      if (newSessionTokenInfo?.success) {
        const newSessionToken = newSessionTokenInfo?.data as string;
        const response = NextResponse.json(
          {
            success: true,
            message: "Admin logged in successfully",
          },
          {
            status: statusCode.OK,
          }
        );
        response.cookies.set(
          "session-token",
          newSessionToken,
          cookieOptions({
            expires: 24 * 60 * 60 * 1000,
          })
        );
        return response;
      }
    }

    // Checking if user exits
    const user = await USER_model.findOne({
      username: validatedUser.data.username,
    });

    if (!user) {
      console.log("User does not exist.");
      return NextResponse.json(
        {
          success: false,
          message: "User doesn't exists",
        },
        { status: statusCode.NOT_FOUND }
      );
    }

    // user password verification
    const isPasswordValid = await bcrypt.compare(
      validatedUser.data.password,
      user.password
    );
    // validating the input password
    if (!isPasswordValid) {
      console.log("Password not valid");
      return NextResponse.json(
        {
          success: false,
          message: "Invalid Password",
        },
        {
          status: statusCode.UNAUTHORISED,
        }
      );
    }

    // Checking is user verified
    if (!user.isVerified) {
      const newAuthTokenInfo = await tokenGenerator({
        userId: user._id,
        username: user.username,
        tokenExpirationTime: process.env.JWT_AUTH_EXPIRY as string,
        getSecretKey: getAuthSecretKey,
      });
      if (!newAuthTokenInfo?.success) {
        throw new Error(`${newAuthTokenInfo?.message}`);
      }
      const response = NextResponse.json(
        {
          success: false,
          message: "Verify your email id",
          verified: false,
        },
        {
          status: statusCode.BAD_REQUEST,
        }
      );
      const newAuthToken = newAuthTokenInfo?.data as string;
      response.cookies.set(
        "auth-token",
        newAuthToken,
        cookieOptions({
          expires: 60 * 60 * 1000,
        })
      );
      return response;
    }

    // generating the session token
    const newSessionTokenInfo = await tokenGenerator({
      userId: user._id,
      username: user.username,
      tokenExpirationTime: process.env.JWT_SESSION_EXPIRY as string,
      getSecretKey: getSessionSecretKey,
    });

    const newRefreshTokenInfo = await tokenGenerator({
      userId: user._id,
      username: user.username,
      tokenExpirationTime: process.env.JWT_REFRESH_TOKEN_EXPIRY!,
      getSecretKey: getRefreshTokenSecretKey,
    });

    if (!newSessionTokenInfo?.success || !newRefreshTokenInfo?.success) {
      return NextResponse.json(
        {
          success: false,
          message: [newSessionTokenInfo?.message, newRefreshTokenInfo?.message],
        },
        {
          status: statusCode.INTERNAL_SERVER_ERROR,
        }
      );
    }

    const newSessionToken = newSessionTokenInfo?.data as string;
    const newRefreshToken = newRefreshTokenInfo?.data as string;

    const salt = await bcrypt.genSalt(Number(process.env.BCRYPT_SALT));
    const hashedRefreshToken = await bcrypt.hash(
      newRefreshTokenInfo.data as string,
      salt
    );

    user.refreshToken = hashedRefreshToken;
    await user.save();

    // Validating the data sending from server to client
    const validatedData = userFetchDataSchema.safeParse(user);
    if (!validatedData.success) {
      return NextResponse.json({
        success: false,
        message: validatedData.error.issues + "(server error)",
      });
    }

    const response = NextResponse.json(
      {
        success: true,
        message: "Logged in successfully",
        payload: validatedData.data,
      },
      {
        status: statusCode.OK,
      }
    );

    response.cookies.set(
      "session-token",
      newSessionToken,
      cookieOptions({
        expires: 24 * 60 * 60 * 1000,
      })
    );

    response.cookies.set(
      "refresh-token",
      newRefreshToken,
      cookieOptions({
        expires: 30 * 60 * 60 * 1000,
      })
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
        message: `Error occurred , ${error.message} (server error)`,
      },
      { status: statusCode.INTERNAL_SERVER_ERROR }
    );
  }
};
