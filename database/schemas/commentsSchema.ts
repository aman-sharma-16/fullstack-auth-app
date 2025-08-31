import { postConst } from "@/constants/appValues/postSchemaConstants";
import { userConst } from "@/constants/appValues/userSchemaConstants";
import { Schema, Document } from "mongoose";

interface COMMENTS_SCHEMA extends Document {
  userName: String;
  message: string;
  commentLikes: number;
  postId: Schema.Types.ObjectId;
}

export const comment_schema_db: Schema<COMMENTS_SCHEMA> = new Schema({
  userName: {
    type: String,
    required: true,
    trim: true,
    minlength: userConst.usernameMinLength,
    maxlength: userConst.usernameMaxLength,
  },
  message: {
    type: String,
    required: true,
    trim: true,
    maxlength: postConst.commentMessageMaxLength,
  },
  commentLikes: {
    type: Number,
    trim: true,
  },
  postId: {
    type: Schema.Types.ObjectId,
    required: true,
    trim: true,
  },
});
