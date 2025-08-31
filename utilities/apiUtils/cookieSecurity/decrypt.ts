import { createDecipheriv } from "crypto";
import { getCipherKey } from "./cookieSecurityKeyProvider";

export const decryptCookieValue = (payload64: string) => {
  const key = getCipherKey();
  const payload = Buffer.from(payload64, "base64").toString("hex");

  const IV = payload.substring(0, 32);
  const encryptedText = payload.substring(32, payload.length - 32);
  const authTag = payload.substring(payload.length - 32, payload.length);

  try {
    const decipher = createDecipheriv(
      "aes-256-gcm",
      key,
      Buffer.from(IV, "hex")
    );
    decipher.setAuthTag(Buffer.from(authTag, "hex"));
    let plainText = decipher.update(encryptedText, "hex", "utf-8");
    plainText += decipher.final("utf-8");
    return {
      success: true,
      message: plainText,
    };
  } catch (error: any) {
    if (error instanceof error) {
      console.log("Error occurred : ", error.message);
    }
    return {
      success: false,
      message: "Token error occurred",
    };
  }
};
