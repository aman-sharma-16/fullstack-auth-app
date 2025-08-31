import { sendEmailSchema } from "@/zodValidationSchemas/sendEmailSchema";
import nodemailer from "nodemailer";
import { z } from "zod";

export const sendEmail = ({
  to,
  subject,
  html,
}: z.infer<typeof sendEmailSchema>) => {
  try {

    const transporter = nodemailer.createTransport({
      service: "gmail",
      secure: true,
      port: 465,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailParams = sendEmailSchema.parse({
      to,
      subject,
      html,
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: mailParams.to,
      subject: mailParams.subject,
      html: mailParams.html,
    };

    transporter.sendMail(mailOptions, (error, info) => {
      if (error) {
        console.log(error.message);
        return false
      } else {
        console.log("Mail sent successfully : ", info.messageId);
        return true
      }
    });
  } catch (error: any) {
    // The corresponding console log and response are handled by the target api.
    if (error instanceof Error) {
      throw new Error(error.message);
    }
  }
};
