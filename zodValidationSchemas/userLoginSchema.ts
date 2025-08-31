import z from "zod";
import { userNameValidation, userPasswordSchema } from "./userSignUpSchema";

export const loginSchema = z.object({
  username: userNameValidation,
  password: userPasswordSchema,
});
