import { statusCode } from "@/constants/statusCodeInfo";
import { NextRequest, NextResponse } from "next/server";
import { ZodIssue } from "zod";
import bcrypt from "bcryptjs";
import { POST_model } from "@/database/models/userModel";
import { adminSessionTokenChecker } from "@/utilities/apiUtils/tokenCheckers/adminSessionTokenChecker";

export const GET = async (
  request: NextRequest
): Promise<
  NextResponse<{
    success: boolean;
    message: string | ZodIssue[];
    payload?: any;
  }>
> => {
  try {
    const tokenData = await adminSessionTokenChecker(request);

    if (!tokenData.success) {
      return NextResponse.json(
        { success: tokenData.success, message: tokenData.message! },
        { status: tokenData.status }
      );
    }

    console.log(tokenData.payload);

    return NextResponse.json({
      success: true,
      message: tokenData.payload?.identifierCode!,
    });
  } catch (error: any) {
    if (error instanceof Error) {
      console.log("Error occurred : ", error.message);
    }
    return NextResponse.json({
      success: false,
      message: `Error occurred : ,${error.message}`,
    });
  }
};
