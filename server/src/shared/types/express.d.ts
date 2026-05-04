import express from "express";
import { JwtPayload } from "jsonwebtoken";

export type Req<
  Params = any,
  ResBody = any,
  ReqBody = any,
  ReqQuery = any,
> = express.Request<Params, ResBody, ReqBody, ReqQuery>;
export type Res = express.Response;
export type Next = express.NextFunction;

declare global {
  namespace Express {
    interface Request {
      user:
        | {
            userId: string;
            role: string;
            profileId?: string;
            companyId?: string;
          }
        | undefined;
    }
  }
}
