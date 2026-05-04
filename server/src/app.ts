import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

// routes
import apiOneRouter from "./api/v1.ts";
import { errorMiddleware } from "./shared/middleware/error_middleware.ts";

import "./subscribers/notifications.ts";

const app = express();

const allowedOrigins = [
  "http://localhost:3000",
  "http://localhost:5173",
  "https://exponent-habitable-sprout.ngrok-free.dev",
];

app.use(
  cors({
    origin: (origin, callback) => {
      if (
        !origin ||
        allowedOrigins.includes(origin) ||
        origin.includes("ngrok-free")
      ) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  }),
);

app.use(cookieParser());
app.use(express.json());

// routes
app.use("/api/v1", apiOneRouter);

app.use(errorMiddleware);

export default app;
