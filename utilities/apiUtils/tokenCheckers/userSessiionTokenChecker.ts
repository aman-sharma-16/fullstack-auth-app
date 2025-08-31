import { NextRequest } from "next/server";
import { statusCode } from "@/constants/statusCodeInfo";
import { JWTPayload, JWTVerifyResult } from "jose";
import { payloadProps } from "@/constants/typesConst";
import { verifyUserToken } from "@/utilities/tokenGeneatorAndValidator";
import { getSessionSecretKey } from "@/utilities/jwtKeyProvider";

export const userSessionTokenChecker = async (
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
    getSecretKey: getSessionSecretKey,
  });

  if (!verifiedUser?.success) {
    return {
      success: false,
      message: "User session expired",
      status: statusCode.UNAUTHORISED,
    };
  }

  const { payload } = verifiedUser?.data as JWTVerifyResult<
    JWTPayload & payloadProps
  >;

  if (!payload?.userId) {
    return {
      success: false,
      message: "User id is required but it's missing",
      status: statusCode.BAD_REQUEST,
    };
  }

  return {
    success: true,
    payload: { userId: payload.userId, username: payload.username },
  };
};
