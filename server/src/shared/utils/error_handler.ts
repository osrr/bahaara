import {
  PrismaClientInitializationError,
  PrismaClientKnownRequestError,
  PrismaClientRustPanicError,
  PrismaClientValidationError,
} from "@prisma/client/runtime/client";
import express from "express";
import config from "../config/config.ts";

export class RequestError extends Error {
  statusCode: number;
  message: string;
  meta?: Record<string, unknown> | undefined;

  constructor(
    message: string,
    statusCode: number,
    meta?: Record<string, unknown>,
  ) {
    super(message);
    this.statusCode = statusCode;
    this.message = message;
    this.meta = meta ?? undefined;
  }

  static IsRequestError(error: unknown): error is RequestError {
    return error instanceof RequestError;
  }

  static fromError(error: unknown): RequestError {
    if (error instanceof RequestError) return error;

    if (error instanceof PrismaClientKnownRequestError) {
      if (error.code === "P2002") {
        return new RequestError("Record already recordExists", 409, error.meta);
      }

      if (error.code === "P2025") {
        return new RequestError("Record not found", 404, error.meta);
      }

      return new RequestError("Database error", 500, error.meta);
    }

    if (error instanceof PrismaClientValidationError) {
      return new RequestError("Invalid data provided", 400, {
        reason: error.message,
      });
    }

    if (
      error instanceof PrismaClientInitializationError ||
      error instanceof PrismaClientRustPanicError
    ) {
      return new RequestError("Database connection error", 500);
    }

    return new RequestError("Internal server error", 500);
  }
}

export const respondWithError = (res: express.Response, err: unknown) => {
  const e = RequestError.fromError(err);
  return res.status(e.statusCode).json({
    message: e.message,
    meta: config.nodeEnv !== "production" && e.meta,
  });
};
