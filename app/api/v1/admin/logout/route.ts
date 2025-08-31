import { disconnectDB } from "@/database/dbConnection";
import { statusCode } from "@/constants/statusCodeInfo";
import { NextRequest, NextResponse } from "next/server";
import { verifyUserToken } from "@/utilities/tokenGeneatorAndValidator";
import { getAdminSecretKey } from "@/utilities/jwtKeyProvider";

export const GET = async (
  request: NextRequest
): Promise<
  NextResponse<{
    success: boolean;
    message: string;
  }>
> => {
  try {
    const verifiedUser = await verifyUserToken({
      request: request,
      token_name: "session-token",
      getSecretKey: getAdminSecretKey,
    });

    if (!verifiedUser?.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized access , login",
        },
        {
          status: statusCode.UNAUTHORISED,
        }
      );
    }

    const response = NextResponse.json(
      {
        success: true,
        message: "Logged out successfully",
      },
      {
        status: statusCode.OK,
      }
    );

    response.cookies.delete("auth-token");
    response.cookies.delete("session-token");
    response.cookies.delete("refresh-token");
    await disconnectDB();
    return response;
  } catch (error: any) {
    if (error instanceof Error) {
      console.log("Error occurred ", error.message);
    }
    return NextResponse.json(
      {
        success: false,
        message: `Error occurred , ${error.message}`,
      },
      {
        status: statusCode.INTERNAL_SERVER_ERROR,
      }
    );
  }
};
