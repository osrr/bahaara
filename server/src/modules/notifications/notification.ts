import { requireAuth } from "@/shared/middleware/auth_middleware.ts";
import express from "express";
import { notificationController } from "./notification_controller.ts";

const router = express.Router();

router.get("/", requireAuth, notificationController.getForUser);
router.put("/", requireAuth, notificationController.markReadMany);

export default router;
