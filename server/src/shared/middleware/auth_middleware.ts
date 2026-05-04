import express from "express";
import config from "../config/config.ts";
import jwt from "jsonwebtoken";

export const requireAuth = (
  req: express.Request,
  res: express.Response,
  next: express.NextFunction,
) => {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  try {
    const decoded = jwt.verify(
      token,
      config.jwt_secret,
    ) as Express.Request["user"];
    req.user = decoded as {
      userId: string;
      role: string;
      profileId: string;
      companyId: string;
    };
    next();
  } catch (err) {
    res.status(401).json({ error: "Invalid token" });
  }
};

export const optionalAuth = (
  req: express.Request,
  res: express.Response,
  next: express.NextFunction,
) => {
  const token = req.cookies.token;

  if (!token) {
    req.user = undefined;
    return next();
  }

  try {
    const decoded = jwt.verify(token, config.jwt_secret) as {
      userId: string;
      role: string;
    };
    req.user = decoded;
    next();
  } catch (err) {
    req.user = undefined;
    next();
  }
};
