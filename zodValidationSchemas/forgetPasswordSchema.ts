import { z } from "zod";
import { userPasswordSchema } from "./userSignUpSchema";

export const forgetPasswordSchema = z.object({
  newPassword: userPasswordSchema,
  confirmPassword: userPasswordSchema,
});
