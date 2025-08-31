export const getCipherKey = () => {
  const key = Buffer.from(process.env.AES_256_GCM_KEY!, "hex");
  return key;
};

