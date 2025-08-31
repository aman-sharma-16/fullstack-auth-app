import { apiRoutePath } from "@/constants/routeConst/apiRoutes";
import { frontendRoutePath } from "@/constants/routeConst/frontendRoutes";
import { statusCode } from "@/constants/statusCodeInfo";
import { NextRequest, NextResponse } from "next/server";
import { authCheckMiddleware } from "./authCheckMiddleware";
import { verifyUserToken } from "@/utilities/tokenGeneatorAndValidator";
import { getAdminSecretKey } from "@/utilities/jwtKeyProvider";

export const nonLoggedInOnlyMiddleware = async (request: NextRequest) => {
  const routePath = request.nextUrl.pathname;

  if (request.cookies.has("session-token")) {
    // for frontend
    if (
      [
        frontendRoutePath.user.login,
        frontendRoutePath.user.signup,
        frontendRoutePath.user.forgotPassword.validate,
        frontendRoutePath.homeNavLinks.Home,
      ].includes(routePath)
    ) {
      return NextResponse.redirect(
        new URL(frontendRoutePath.mainApp.main, request.url)
      );
    }

    // for backend
    if (
      [
        apiRoutePath.auth.login,
        apiRoutePath.auth.signup,
        apiRoutePath.auth.forgotPassword.generateAuthOtp,
      ].includes(routePath)
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Logged in users can't access",
        },
        {
          status: statusCode.UNAUTHORISED,
        }
      );
    }

    // if logged in user tries to access admin routes
    if (routePath.startsWith(frontendRoutePath.admin.main)) {
      const verifiedUser = await verifyUserToken({
        request: request,
        token_name: "session-token",
        getSecretKey: getAdminSecretKey,
      });

      if (!verifiedUser?.success) {
        return NextResponse.redirect(
          new URL(frontendRoutePath.mainApp.main, request.url)
        );
      }
    }
  }
  return authCheckMiddleware(request);
};
