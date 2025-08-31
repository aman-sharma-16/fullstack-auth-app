import { statusCode } from "@/constants/statusCodeInfo";
import { NextRequest, NextResponse, userAgent } from "next/server";
import { randomUUID } from "crypto";
import { ZodIssue } from "zod";
import { userSessionTokenChecker } from "@/utilities/apiUtils/tokenCheckers/userSessiionTokenChecker";

export const GET = async (
  request: NextRequest
): Promise<
  NextResponse<{
    success: boolean;
    message: string | ZodIssue[];
  }>
> => {
  try {

    const tokenData = await userSessionTokenChecker(request);

    if (!tokenData.success) {
      return NextResponse.json(
        { success: tokenData.success, message: tokenData.message! },
        { status: tokenData.status }
      );
    }

    console.log(tokenData.payload);

    const UUID = randomUUID();
    // console.log(UUID);
    const info = userAgent(request);
    console.log(info);
    const response = NextResponse.json(
      {
        success: true,
        message: "Feedback received",
      },
      {
        status: statusCode.CREATED,
      }
    )

    return response;
  } catch (error: any) {
    if (error instanceof Error) {
      console.log("Error occurred ", error.message);
    }
    return NextResponse.json(
      {
        success: false,
        message: `Error occurred ,${error.message}`,
      },
      {
        status: statusCode.INTERNAL_SERVER_ERROR,
      }
    );
  }
};

export const POST = async (request: NextRequest) => {
  try {
  

    return NextResponse.json(
      {
        success: true,
        message: "hello",
      },
      {
        status: statusCode.OK,
      }
    );
  } catch (error: any) {
    if (error instanceof Error) {
      console.log("Error occurred ", error.message);
    }
    return NextResponse.json(
      {
        success: false,
        message: `Error occurred ,${error.message}`,
      },
      {
        status: statusCode.INTERNAL_SERVER_ERROR,
      }
    );
  }
};
