import { NextRequest, NextResponse } from "next/server";
import { tokenGenerator, verifyUserToken } from "./tokenGeneatorAndValidator";
import {
  getRefreshTokenSecretKey,
  getSessionSecretKey,
} from "./jwtKeyProvider";
import { JWTPayload, JWTVerifyResult } from "jose";
import { USER_model } from "@/database/models/userModel";
import bcrypt from "bcryptjs";
import { cookieOptions } from "./apiUtils/cookieSecurity/cookieOptions";
import { connectDB } from "@/database/dbConnection";

export const refreshSessionToken = async (
  request: NextRequest
): Promise<{
  success: boolean;
  message?: string;
  response?: NextResponse;
}> => {
  await connectDB()
  const refreshTokenPresent = request.cookies.has("refresh-token");

  if (!refreshTokenPresent) {
    return {
      success: false,
      message: "User session expired",
    };
  }

  const refreshTokenData = await verifyUserToken({
    request: request,
    token_name: "refresh-token",
    getSecretKey: getSessionSecretKey,
  });

  if (!refreshTokenData?.success) {
    return {
      success: false,
      message: "User session expired",
    };
  }

  const { payload } = refreshTokenData.data as JWTVerifyResult<JWTPayload>;
  const user = await USER_model.findById(payload?.userId);

  if (!refreshTokenData?.success) {
    return {
      success: false,
      message: "User not found",
    };
  }

  const isValidRefreshToken = bcrypt.compare(
    refreshTokenData.data as string,
    user.refreshToken
  );

  if (!isValidRefreshToken) {
    return {
      success: false,
      message: "Invalid refresh token",
    };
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
    return {
      success: false,
      message: "Token refreshment failed",
    };
  }

  const salt = await bcrypt.genSalt(Number(process.env.BCRYPT_SALT));
  const hashedRefreshToken = await bcrypt.hash(
    newRefreshTokenInfo.data as string,
    salt
  );

  user.refreshToken = hashedRefreshToken;
  await user.save();

  const response = NextResponse.next();
  response.cookies.set(
    "session-token",
    newSessionTokenInfo.data as string,
    cookieOptions({
      expires: 24 * 60 * 60 * 1000,
    })
  );

  response.cookies.set(
    "refresh-token",
    newRefreshTokenInfo.data as string,
    cookieOptions({
      expires: 30 * 60 * 60 * 1000,
    })
  );

  return {
    success: true,
    response: response,
  };
};
