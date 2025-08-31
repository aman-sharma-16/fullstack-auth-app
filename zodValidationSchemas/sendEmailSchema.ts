import { emailConst } from "@/constants/appValues/emailSchemaConstants";
import { z } from "zod";

export const sendEmailSchema = z.object({
  to: z.string().email(),
  subject: z
    .string()
    .max(
      emailConst.subjectLength,
      `Subject cannot be greater than ${emailConst.subjectLength} character`
    ),
  html: z.string(),
});
