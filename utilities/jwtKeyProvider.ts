export const getAuthSecretKey = () => {
  const textEncoder = new TextEncoder();
  return textEncoder.encode(process.env.JWT_AUTH_SECRET_KEY);
};

export const getAuthForgotPassSecretKey = () => {
  const textEncoder = new TextEncoder();
  return textEncoder.encode(process.env.JWT_AUTH_FORGOT_PASS_KEY);
};

export const getSessionSecretKey = () => {
  const textEncoder = new TextEncoder();
  return textEncoder.encode(process.env.JWT_SESSION_SECRET_KEY);
};

export const getAdminSecretKey = () => {
  const textEncoder = new TextEncoder();
  return textEncoder.encode(process.env.JWT_ADMIN_SECRET_KEY);
};

export const getRefreshTokenSecretKey = () => {
  const textEncoder = new TextEncoder();
  return textEncoder.encode(process.env.JWT_REFRESH_SECRET_KEY);
};