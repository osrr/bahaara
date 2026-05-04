import express from "express";
import { requireAuth } from "@/shared/middleware/auth_middleware.ts";
import { storageController } from "./storage_controller.ts";

const router = express.Router();

router.get("/signed-url", storageController.getSignedUrl);
router.post("/upload-url", requireAuth, storageController.getPresignedUrl);
router.post("/avatar-upload-url", requireAuth, storageController.getAvatarUrl);
router.delete("/delete", requireAuth, storageController.delete);

export default router;
