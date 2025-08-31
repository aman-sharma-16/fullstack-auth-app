import { connectDB, disconnectDB } from "@/database/dbConnection";
import { statusCode } from "@/constants/statusCodeInfo";
import { NextRequest, NextResponse } from "next/server";
import { verifyUserToken } from "@/utilities/tokenGeneatorAndValidator";
import { getRefreshTokenSecretKey } from "@/utilities/jwtKeyProvider";
import { USER_model } from "@/database/models/userModel";
import { JWTPayload, JWTVerifyResult } from "jose";
import { payloadProps } from "@/constants/typesConst";

export const GET = async (
  request: NextRequest
): Promise<
  NextResponse<{
    success: boolean;
    message: string;
  }>
> => {
  try {
    if (!request.cookies.has("refresh-token")) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized access (api message)",
        },
        {
          status: statusCode.UNAUTHORISED,
        }
      );
    }

    const verifiedUser = await verifyUserToken({
      request: request,
      token_name: "refresh-token",
      getSecretKey: getRefreshTokenSecretKey,
    });

    if (!verifiedUser?.success) {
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

    const { payload } = verifiedUser.data as JWTVerifyResult<
      JWTPayload & payloadProps
    >;
    
    // connecting to database
    await connectDB();

    const user = await USER_model.findById(payload.userId);

    if (!user) {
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

    user.refreshToken = undefined;
    await user.save();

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
