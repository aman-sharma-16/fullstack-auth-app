import { NextRequest } from "next/server";
import { statusCode } from "@/constants/statusCodeInfo";
import { payloadProps } from "@/constants/typesConst";
import { JWTPayload, JWTVerifyResult } from "jose";
import bcrypt from "bcryptjs";
import { getAdminSecretKey } from "@/utilities/jwtKeyProvider";
import { verifyUserToken } from "@/utilities/tokenGeneatorAndValidator";

export const adminSessionTokenChecker = async (
  request: NextRequest
): Promise<{
  success: boolean;
  message?: string;
  status?: number;
  payload?: payloadProps;
}> => {

  const verifiedUser = await verifyUserToken({
    request: request,
    token_name: "session-token",
    getSecretKey: getAdminSecretKey,
  });

  if (!verifiedUser?.success) {
    return {
      success: false,
      message: "User session expired",
      status: statusCode.UNAUTHORISED,
    };
  }

  const { payload } = verifiedUser.data as JWTVerifyResult<
    JWTPayload & payloadProps
  >;

  if (!payload?.identifierCode) {
    console.log("Error occurred : unauthorised access");
    return {
      success: false,
      message: "Unauthorized access",
      status: statusCode.UNAUTHORISED,
    };
  }
  // Verifying the admin
  const isAdminValid = await bcrypt.compare(
    process.env.ADMIN_TOKEN as string,
    payload?.identifierCode as string
  );

  if (!isAdminValid) {
    console.log("Unauthorised access : credential mismatch");
    return {
      success: false,
      message: "Unauthorized access : credential mismatch",
      status: statusCode.UNAUTHORISED,
    };
  }

  return {
    success: true,
    payload: {
      userId: payload.userId,
      username: payload.username,
      identifierCode: payload?.identifierCode,
    },
  };
};
