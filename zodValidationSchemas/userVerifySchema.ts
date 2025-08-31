import { userConst } from "@/constants/appValues/userSchemaConstants";
import z from "zod";

export const verificationCodeSchema = z.object({
  verificationCode: z
    .string()
    .length(
      userConst.verificationCodeLength,
      `Code must be ${userConst.verificationCodeLength} characters long`
    ),
});
