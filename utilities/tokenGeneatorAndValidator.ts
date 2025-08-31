import { JWTPayload, JWTVerifyResult, SignJWT, jwtVerify } from "jose";
import { nanoid } from "nanoid";
import { NextRequest } from "next/server";
import { decryptCookieValue } from "./apiUtils/cookieSecurity/decrypt";
import { encryptCookieValue } from "./apiUtils/cookieSecurity/encrypt";

type tokenInputProps = {
  userId: string;
  username: string;
  identifierCode?: string;
  otpSent?: boolean; // FIXME : refactor the code and remove it if not neccessary
  otpVerified?: boolean; // FIXME : refactor the code and remove it if not neccessary
  getSecretKey: Function;
  tokenExpirationTime: string;
};

type responseProps = {
  success: boolean;
  message: string;
  data?: JWTVerifyResult<JWTPayload> | string;
};

export const tokenGenerator = async ({
  userId,
  username,
  identifierCode,
  otpSent,
  otpVerified,
  tokenExpirationTime,
  getSecretKey,
}: tokenInputProps): Promise<responseProps | undefined> => {
  const jwtId = nanoid();
  let response: responseProps;
  try {
    const jwtToken = await new SignJWT({
      userId,
      username,
      identifierCode,
      otpSent,
      otpVerified,
    })
      .setProtectedHeader({ alg: "HS256" })
      .setJti(jwtId)
      .setIssuer("http://localhost:3000")
      .setAudience("http://localhost:3000")
      .setSubject(username || "")
      .setIssuedAt()
      .setExpirationTime(tokenExpirationTime)
      .sign(getSecretKey());
    response = {
      success: true,
      message: "successfully created the token",
      data: encryptCookieValue(jwtToken),
    };
    return response;
  } catch (error) {
    if (error instanceof Error) {
      console.log("Error occured : ", error.message);
      return {
        success: false,
        message: `Error occured : ${error.message}`,
      };
    }
  }
};

export const verifyUserToken = async ({
  request,
  token_name,
  getSecretKey,
}: {
  request: NextRequest;
  token_name: "session-token" | "auth-token" | "refresh-token";
  getSecretKey: Function;
}): Promise<responseProps | undefined> => {
  let response: responseProps;
  try {
    const user_token = request.cookies.get(token_name);

    const decryptedToken = decryptCookieValue(user_token?.value as string);

    if (!decryptedToken.success) {
      response = {
        success: false,
        message: decryptedToken.message,
      };
      return response;
    }

    const verifiedUserData = await jwtVerify(
      decryptedToken?.message as string,
      getSecretKey(),
      {
        algorithms: ["HS256"],
      }
    );
    response = {
      success: true,
      message: "Successfully verified the token",
      data: verifiedUserData,
    };
    return response;
  } catch (error: any) {
    if (error instanceof Error) {
      console.log("Error occurred", error.message, "(token error)");
      response = {
        success: false,
        message: `Error occured : ${error.message}`,
      };
      return response;
    }
  }
};
