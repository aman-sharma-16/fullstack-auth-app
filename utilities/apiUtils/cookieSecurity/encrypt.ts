import { createCipheriv, randomBytes } from "crypto";
import { getCipherKey } from "./cookieSecurityKeyProvider";

export const encryptCookieValue = (plainText: string) => {
  const key = getCipherKey();
  const IV = randomBytes(16);

  const cipher = createCipheriv("aes-256-gcm", key, IV);
  let encryptedText = cipher.update(plainText, "utf-8", "hex");
  encryptedText += cipher.final("hex");

  const authTag = cipher.getAuthTag().toString("hex");

  const payload = IV.toString("hex") + encryptedText + authTag;
  const payload64 = Buffer.from(payload, "hex").toString("base64");

  return payload64;
};
