import jwt from "jsonwebtoken";
import config from "../config/config.ts";

type JwtPayload = {
  userId: string;
  role: string;
  profileId: string | undefined;
  companyId: string | undefined;
};

export const generateToken = (payload: JwtPayload): string => {
  return jwt.sign(payload, config.jwt_secret, { expiresIn: "7d" });
};
