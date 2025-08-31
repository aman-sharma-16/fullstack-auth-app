import { NextRequest, NextResponse } from "next/server";
import { JWTPayload, jwtVerify, JWTVerifyResult } from "jose";
import { USER_model } from "@/database/models/userModel";
import bcrypt from "bcryptjs";
import { connectDB } from "@/database/dbConnection";
import {
  tokenGenerator,
  verifyUserToken,
} from "@/utilities/tokenGeneatorAndValidator";
import {
  getRefreshTokenSecretKey,
  getSessionSecretKey,
} from "@/utilities/jwtKeyProvider";
import { statusCode } from "@/constants/statusCodeInfo";
import { decryptCookieValue } from "@/utilities/apiUtils/cookieSecurity/decrypt";

export const POST = async (
  request: NextRequest
): Promise<
  NextResponse<{
    success: boolean;
    message?: string;
    newSessionToken?: string;
    newRefreshToken?: string;
  }>
> => {
  const { refreshTokenPresent } = await request.json();

  if (!refreshTokenPresent) {
    return NextResponse.json(
      {
        success: false,
        message: "User session expired (refresh token)",
      },
      {
        status: statusCode.UNAUTHORISED,
      }
    );
  }

  const decryptRefreshToken = decryptCookieValue(refreshTokenPresent);
  if (!decryptRefreshToken.success) {
    return NextResponse.json(
      {
        success: false,
        message: "User session expired (refresh token)",
      },
      {
        status: statusCode.UNAUTHORISED,
      }
    );
  }

  const refreshTokenData = await jwtVerify(
    decryptRefreshToken.message, //contains the actual jwt token
    getRefreshTokenSecretKey,
    {
      algorithms: ["HS256"],
    }
  );

  if (!refreshTokenData) {
    return NextResponse.json(
      {
        success: false,
        message: "User session expired (refresh-token)",
      },
      {
        status: statusCode.UNAUTHORISED,
      }
    );
  }

  await connectDB();

  const user = await USER_model.findById(refreshTokenData.payload.userId);

  if (!user) {
    return NextResponse.json(
      {
        success: false,
        message: "User not found (refresh-token)",
      },
      {
        status: statusCode.UNAUTHORISED,
      }
    );
  }

  const isValidRefreshToken = await bcrypt.compare(
    refreshTokenPresent,
    user.refreshToken
  );

  if (!isValidRefreshToken) {
    return NextResponse.json(
      {
        success: false,
        message: "Invalid refresh token (refresh-token)",
      },
      {
        status: statusCode.UNAUTHORISED,
      }
    );
  }

  const newSessionTokenInfo = await tokenGenerator({
    userId: user._id,
    username: user.username,
    tokenExpirationTime: process.env.JWT_SESSION_EXPIRY!,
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
        message: "Token refreshment failed (refresh-token)",
      },
      {
        status: statusCode.INTERNAL_SERVER_ERROR,
      }
    );
  }

  const salt = await bcrypt.genSalt(Number(process.env.BCRYPT_SALT));
  const hashedRefreshToken = await bcrypt.hash(
    newRefreshTokenInfo.data as string,
    salt
  );

  user.refreshToken = hashedRefreshToken;
  await user.save();

  return NextResponse.json(
    {
      success: true,
      message: "Token refreshed successfully (refresh-token)",
      newSessionToken: newSessionTokenInfo.data as string,
      newRefreshToken: newRefreshTokenInfo.data as string,
    },
    {
      status: statusCode.OK,
    }
  );
};
