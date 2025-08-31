import { z } from "zod";
import { userEmailSchema, userNameValidation } from "./userSignUpSchema";
import { roleEnum } from "@/constants/enums/role";
import { isPaidSchema } from "./isPaidSchema";

export const userFetchDataSchema = z.object({
  id: z.string(),
  username: userNameValidation,
  email: userEmailSchema,
  isVerified: z.boolean(),
  role: roleEnum,
  // isPaid: z.array(isPaidSchema),
});
