import { apiRoutePath } from "@/constants/routeConst/apiRoutes";
import { frontendRoutePath } from "@/constants/routeConst/frontendRoutes";
import { statusCode } from "@/constants/statusCodeInfo";
import { cookieOptions } from "@/utilities/apiUtils/cookieSecurity/cookieOptions";
import { NextRequest, NextResponse } from "next/server";
import { nonLoggedInOnlyMiddleware } from "./nonLoggedInOnlyMiddleware";

export const refreshTokenMiddleware = async (
  request: NextRequest
): Promise<
  | NextResponse<{
      success: boolean;
      message: string;
    }>
  | NextResponse<unknown>
  | undefined
> => {
  if (!request.cookies.has("session-token")) {
    const routePath = request.nextUrl.pathname;

    const routeMap = new Map<string, boolean>([
      ["frontend", routePath.startsWith(frontendRoutePath.mainApp.main)],
      ["backend", routePath.startsWith(apiRoutePath.mainApp.main)],
    ]);

    // for user private routes
    if (routeMap.get("frontend") || routeMap.get("backend")) {
      const ApiResponse = await fetch(
        `${process.env.DOMAIN}/api/v1/auth/refreshToken`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            refreshTokenPresent: request.cookies.get("refresh-token")?.value,
          }),
        }
      );

      const result = await ApiResponse.json();

      if (!result.success) {
        if (routeMap.get("frontend")) {
          return NextResponse.redirect(
            new URL(frontendRoutePath.user.login, request.url)
          );
        } else {
          return NextResponse.json(
            {
              success: false,
              message: result.message,
            },
            {
              status: statusCode.BAD_REQUEST,
            }
          );
        }
      } else {
        console.log("success token refresh");
        const response = NextResponse.next();
        response.cookies.set(
          "session-token",
          result.newSessionToken,
          cookieOptions({
            expires: 24 * 60 * 60 * 1000,
          })
        );

        response.cookies.set(
          "refresh-token",
          result.newRefreshToken,
          cookieOptions({
            expires: 30 * 60 * 60 * 1000,
          })
        );

        return response;
      }
    }

    // Doesn't refreshes the token after expiration and ask admin to relogin

    // for admin frontend
    if (routePath.startsWith(frontendRoutePath.admin.main)) {
      return NextResponse.redirect(
        new URL(frontendRoutePath.user.login, request.url)
      );
    }

    // for admin backend
    if (routePath.startsWith(apiRoutePath.admin.main)) {
      return NextResponse.json(
        {
          success: false,
          message: "Session expired",
        },
        {
          status: statusCode.UNAUTHORISED,
        }
      );
    }
  }
  return await nonLoggedInOnlyMiddleware(request);
};
