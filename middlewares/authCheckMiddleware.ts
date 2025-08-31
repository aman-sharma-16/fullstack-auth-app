import { apiRoutePath } from "@/constants/routeConst/apiRoutes";
import { frontendRoutePath } from "@/constants/routeConst/frontendRoutes";
import { statusCode } from "@/constants/statusCodeInfo";
import { NextRequest, NextResponse } from "next/server";

export const authCheckMiddleware = (request: NextRequest) => {
  const routePath = request.nextUrl.pathname;
  const routeMap = new Map<string, boolean>([
    ["frontend", routePath.startsWith(apiRoutePath.mainApp.main)],
    ["backend", routePath.startsWith(frontendRoutePath.mainApp.main)],
  ]);
  if (!request.cookies.has("auth-token")) {
    // for frontend
    if (
      [
        frontendRoutePath.user.forgotPassword.resetPassword,
        frontendRoutePath.user.forgotPassword.verify,
        frontendRoutePath.user.verify,
      ].includes(routePath)
    ) {
      return NextResponse.redirect(
        new URL(frontendRoutePath.user.login, request.url)
      );
    }

    // for backend
    if (
      [
        apiRoutePath.auth.forgotPassword.setNewPassword,
        apiRoutePath.auth.forgotPassword.verifyUser,
        apiRoutePath.auth.otpVerify,
      ].includes(routePath)
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Not authorised to access.",
        },
        {
          status: statusCode.UNAUTHORISED,
        }
      );
    }
  }
};
