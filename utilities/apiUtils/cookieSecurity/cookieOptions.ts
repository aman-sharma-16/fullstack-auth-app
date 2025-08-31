type cookieOptionsProps = {
  expires: number; // takes input in milliseconds
  domain?: string;
  path?: string;
  sameSite?: "lax" | "strict" | "none";
  priority?: "low" | "medium" | "high";
};

type cookieOptionsReturnProps = {
  httpOnly: boolean;
  secure: boolean;
  expires: number;
};

export const cookieOptions = ({
  expires,
  domain,
  path,
  sameSite,
  priority,
}: cookieOptionsProps): cookieOptionsReturnProps & cookieOptionsProps => {

  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production", //use only for production https networks
    expires: Date.now() + expires,
    domain: domain,
    path: path,
    sameSite: sameSite,
    priority: priority,
  };
};
