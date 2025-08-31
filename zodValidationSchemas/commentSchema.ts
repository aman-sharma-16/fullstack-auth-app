import { postConst } from "@/constants/appValues/postSchemaConstants";
import { z } from "zod";

export const postCommentSchema = z.object({
  userId: z.string(),
  message: z.string().max(postConst.commentMessageMaxLength),
  commentLikes: z.number(),
});
