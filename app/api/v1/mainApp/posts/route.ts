import { statusCode } from "@/constants/statusCodeInfo";
import { POST_model } from "@/database/models/userModel";
import { NextRequest, NextResponse } from "next/server";
import { z, ZodIssue } from "zod";
import { postSchema } from "@/zodValidationSchemas/postSchema";
import { userSessionTokenChecker } from "@/utilities/apiUtils/tokenCheckers/userSessiionTokenChecker";

export const GET = async (
  request: NextRequest
): Promise<
  NextResponse<{
    success: boolean;
    message: string | ZodIssue[];
    payload?: z.infer<typeof postSchema>;
  }>
> => {
  try {
    const posts = await POST_model.find({
      permission: {
        $ne: "deleted",
      },
    });
    if (!posts) {
      return NextResponse.json(
        {
          success: false,
          message: "Post not found",
        },
        {
          status: statusCode.NOT_FOUND,
        }
      );
    }
    return NextResponse.json(
      {
        success: true,
        message: "Posts fetched successfully",
        payload: postSchema.safeParse(posts).data,
      },
      {
        status: statusCode.OK,
      }
    );
  } catch (error: any) {
    if (error instanceof Error) {
      console.log("Error occurred : ", error.message);
    }
    return NextResponse.json(
      {
        success: false,
        message: `Error occurred : ${error.message}`,
      },
      { status: statusCode.INTERNAL_SERVER_ERROR }
    );
  }
};

export const POST = async (
  request: NextRequest
): Promise<
  NextResponse<{
    success: boolean;
    message: string | ZodIssue[];
    payload?: z.infer<typeof postSchema>;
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

    console.log(tokenData.payload?.userId);

    const newPost = await request.json();

    const validatedPost = postSchema.safeParse(newPost);

    return NextResponse.json({
      success: true,
      message: "Post created successfully",
      payload: validatedPost.data,
    });
  } catch (error: any) {
    if (error instanceof Error) {
      console.log("Error occurred : ", error.message);
    }
    return NextResponse.json(
      {
        success: false,
        message: `Error occurred : ${error.message}`,
      },
      { status: statusCode.INTERNAL_SERVER_ERROR }
    );
  }
};
