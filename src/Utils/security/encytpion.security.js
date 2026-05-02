import crypto from "node:crypto";
import { ENCRYPTION_SECRET } from "../../../config/config.service.js";

const IV_LENGTH = 16;
const ENCRYPTION_SECRET_KEY = ENCRYPTION_SECRET;

export const encrypt = async (test) => {
  const iv = crypto.randomBytes(IV_LENGTH);

  const cipher = crypto.createCipheriv(
    "aes-256-cbc",
    ENCRYPTION_SECRET_KEY,
    iv
  );

  let encryptedData = cipher.update(test, "utf-8", "hex");
  encryptedData += cipher.final("hex");

  return `${iv.toString("hex")}:${encryptedData}`;
};

export const decrypt = async (encryptedData) => {
  const [iv, encryptedText] = encryptedData.split(":");

  const binaryLike = Buffer.from(iv.trim(), "hex");

  const decipher = crypto.createDecipheriv(
    "aes-256-cbc",
    ENCRYPTION_SECRET_KEY,
    binaryLike
  );

  let decryptedData = decipher.update(
    encryptedText.trim(),
    "hex",
    "utf-8"
  );

  decryptedData += decipher.final("utf-8");

  return decryptedData;
};