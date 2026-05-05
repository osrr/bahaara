import type { Req, Res } from "@/shared/types/express.js";
import { asyncHandler } from "@/shared/utils/async_handler.ts";
import express from "express";

const router = express.Router();

router.get(
  "/",
  asyncHandler(async (req: Req, res: Res) => {
    console.log("CHECKING SERVER STATUS");
    return res.status(200).json({ message: "🖥️ Server health: ✅ Good" });
  }),
);

export default router;
