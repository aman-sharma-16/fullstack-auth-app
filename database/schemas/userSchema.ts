import { roleEnumTypes } from "@/constants/enums/role";
import { userConst } from "@/constants/appValues/userSchemaConstants";
import { Schema, Document } from "mongoose";

export interface USER_SCHEMA extends Document {
  username: string;
  email: string;
  password: string;
  isVerified: boolean;
  role: roleEnumTypes;
  forgotPasswordToken: string;
  forgotPasswordTokenExpiry: Date;
  verifyToken: string;
  verifyTokenExpiry: Date;
  refreshToken: String;
  nextOtpRequestTimeout: Date;
}

export const user_schema_db: Schema<USER_SCHEMA> = new Schema(
  {
    username: {
      type: String,
      trim: true,
      required: [true, "User name can't be less than 3 characters"],
      unique: true,
      minlength: userConst.usernameMinLength,
      maxlength: userConst.usernameMaxLength,
    },
    email: {
      type: String,
      required: [true, "Email can't be empty"],
      trim: true,
      unique: true,
    },
    password: {
      type: String,
      required: [true, "Password can't be empty"],
      unique: true,
      trim: true,
      minlength: userConst.passwordMinLength,
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    role: {
      type: String,
      default: "user",
    },

    refreshToken: {
      type: String,
      trim: true,
    },

    nextOtpRequestTimeout: Date,
    forgotPasswordToken: String,
    forgotPasswordTokenExpiry: Date,
    verifyToken: String,
    verifyTokenExpiry: Date,
  },
  {
    timestamps: true,
  }
);
