import { connectDB } from "@/database/dbConnection";
import { USER_model } from "@/database/models/userModel";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { signUpSchema } from "@/zodValidationSchemas/userSignUpSchema";
import { ZodIssue } from "zod";
import { statusCode } from "@/constants/statusCodeInfo";
import { tokenGenerator } from "@/utilities/tokenGeneatorAndValidator";
import { getAuthSecretKey } from "@/utilities/jwtKeyProvider";

export const POST = async (
  request: NextRequest
): Promise<
  NextResponse<{
    success: boolean;
    message: string | ZodIssue[];
  }>
> => {
  try {
    const { username, email, password } = await request.json();

    const validatedUser = signUpSchema.safeParse({
      username: username,
      email: email,
      password: password,
    });

    if (!validatedUser.success) {
      console.log("Missing Credentials", validatedUser.error.errors);
      return NextResponse.json(
        {
          success: false,
          message: validatedUser.error.errors,
        },
        {
          status: statusCode.UNPROCESSABLE_ENTITY,
        }
      );
    }

    await connectDB();
    // Check user already exists or not
    let existingUser: { email: string; username: string } | null =
      await USER_model.findOne({
        $or: [
          { email: validatedUser.data.email },
          { username: validatedUser.data.username },
        ],
      });

    if (existingUser?.username === validatedUser.data.username) {
      return NextResponse.json(
        {
          success: false,
          message: "Username is already taken.",
        },
        { status: statusCode.BAD_REQUEST }
      );
    }

    if (existingUser?.email === validatedUser.data.email) {
      return NextResponse.json(
        {
          success: false,
          message: "Email is already in use.",
        },
        { status: statusCode.BAD_REQUEST }
      );
    }

    // Hash the password before saving it to database
    const salt = await bcrypt.genSalt(Number(process.env.BCRYPT_SALT));
    const hashedPassword = await bcrypt.hash(validatedUser.data.password, salt);
    validatedUser.data.password = hashedPassword;

    // Save the user data into the database
    const user = new USER_model(validatedUser.data);
    await user.save();

    // generating the auth-token
    const newAuthTokenInfo = await tokenGenerator({
      userId: user._id,
      username: user.username,
      tokenExpirationTime: "10m",
      getSecretKey: getAuthSecretKey,
    });

    if (!newAuthTokenInfo?.success) {
      throw new Error(`${newAuthTokenInfo?.message}`);
    }

    const newAuthToken = newAuthTokenInfo?.data as string;
    const response = NextResponse.json(
      {
        success: true,
        message: "SignUp is successful",
      },
      {
        status: statusCode.OK,
      }
    );
    response.cookies.set("auth-token", newAuthToken, { httpOnly: true });

    // returns new NextResponse and frontend redirects to ("/login");
    return response;
  } catch (error: any) {
    if (error instanceof Error) {
      console.error("Error occurred", error.message);
    }
    return NextResponse.json(
      {
        success: false,
        message: `Error occurred, ${error.message} (server error)`,
      },
      {
        status: statusCode.INTERNAL_SERVER_ERROR,
      }
    );
  }
};
