import { NextRequest, NextResponse } from "next/server";
import { statusCode } from "./constants/statusCodeInfo";
import { refreshTokenMiddleware } from "./middlewares/refreshTokenMiddleware";

export const middleware = async (request: NextRequest) => {
  try {
    return await refreshTokenMiddleware(request);
  } catch (error: any) {
    console.log(error.message);

    return NextResponse.json(
      {
        success: false,
        message: "middleware error occurred",
      },
      {
        status: statusCode.INTERNAL_SERVER_ERROR,
      }
    );
  }
};

const config = {
  matcher: ["/:path*"],
};
