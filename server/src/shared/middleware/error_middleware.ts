import express from "express";

export const errorMiddleware = (
  err: any,
  req: express.Request,
  res: express.Response,
  next: express.NextFunction,
) => {
  console.log(err.stack);

  const status = err.statusCode || 500;
  return res.status(status).json({
    error: {
      message: err.message || "Internal server error",
    },
  });
};
