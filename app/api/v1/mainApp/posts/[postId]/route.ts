import { statusCode } from "@/constants/statusCodeInfo";
import { connectDB } from "@/database/dbConnection";
import { POST_model } from "@/database/models/userModel";
import { POST_SCHEMA } from "@/database/schemas/postsSchema";
import { userSessionTokenChecker } from "@/utilities/apiUtils/tokenCheckers/userSessiionTokenChecker";
import { Types } from "mongoose";
import { NextRequest, NextResponse } from "next/server";
import { ZodIssue } from "zod";

export const GET = async (
  request: NextRequest,
  {
    params,
  }: {
    params: {
      postId: string;
    };
  }
): Promise<
  NextResponse<{
    success: boolean;
    message: string | ZodIssue[];
    post?: POST_SCHEMA;
  }>
> => {
  // FIXME : Verify the post permissions and then allow access to the posts
  await connectDB();
  try {
    const { postId } = params;
    const post = await POST_model.findOne({
      $and: [
        { id: new Types.ObjectId(postId) },
        { permission: { $ne: "deleted" } },
      ],
    });
    // TODO : implement the code for the permission "private"
    if (!post) {
      console.log("Requested post doesn't exists");
      return NextResponse.json(
        {
          success: false,
          message: "Resource not found",
        },
        {
          status: statusCode.NOT_FOUND,
        }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Post fetched successfully",
        post: post,
      },
      { status: statusCode.OK }
    );
  } catch (error: any) {
    if (error instanceof Error) {
      console.log("Error occurred :", error.message);
    }
    return NextResponse.json(
      {
        success: false,
        message: `Error occurred : ${error.message}`,
      },
      {
        status: statusCode.INTERNAL_SERVER_ERROR,
      }
    );
  }
};

export const DELETE = async (
  request: NextRequest,
  {
    params,
  }: {
    params: {
      postId: string;
    };
  }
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

    console.log(tokenData.payload?.userId);
    const { postId } = params;
    const post = await POST_model.findOne({
      $and: [
        { ownerId: tokenData.payload?.userId },
        { id: new Types.ObjectId(postId) },
        { permission: { $ne: "deleted" } },
      ],
    });

    if (!post) {
      return NextResponse.json({
        success: false,
        message: "Post does not exits",
      });
    }

    post.permissions = "deleted";
    await post.save();

    return NextResponse.json({
      success: true,
      message: "Post deleted successfully",
    });
  } catch (error: any) {
    console.log("Error occurred : ", error.message);
    return NextResponse.json(
      {
        success: false,
        message: `Error occurred : ${error.message}`,
      },
      {
        status: statusCode.INTERNAL_SERVER_ERROR,
      }
    );
  }
};
