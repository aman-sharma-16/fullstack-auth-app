import { userConst } from "@/constants/appValues/userSchemaConstants";
import z from "zod";

export const userNameValidation = z
  .string()
  .min(
    userConst.usernameMinLength,
    `Username can't be less than ${userConst.usernameMinLength} characters`
  )
  .max(
    userConst.usernameMaxLength,
    `Username can't  be greater than ${userConst.usernameMaxLength} characters`
  )
  .regex(/^[a-zA-Z0-9_]+$/, "Username should not contain special characters");

export const userEmailSchema = z.string().email("Invalid email");

export const userPasswordSchema = z
  .string()
  .min(
    userConst.passwordMinLength,
    `Password must be atleast ${userConst.passwordMinLength} characters long`
  )
  .max(
    userConst.passwordMaxLength,
    `Password can be atmost ${userConst.passwordMaxLength} characters long`
  )
  .regex(
    /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z])(?=.*[!@#$%^&*()-_+=])[A-Za-z\d!@#$%^&*()-_+=]+$/gm,
    "Password should contain atleast one uppercase letter,one lowercase letter,one special character and one numeric value"
  );

export const signUpSchema = z.object({
  username: userNameValidation,
  email: userEmailSchema,
  password: userPasswordSchema,
});
