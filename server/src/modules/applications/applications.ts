import { requireAuth } from "@/shared/middleware/auth_middleware.ts";
import express from "express";
import {
  applicationsController,
  appliedStatusController,
} from "./applications_controller.ts";

const router = express.Router();

router.get("/profile/:profileId", requireAuth, applicationsController.getAll);
router.get(
  "/profile/:profileId/status/:jobId",
  requireAuth,
  appliedStatusController,
);
router.get("/:id", requireAuth, applicationsController.getById);

// router.get("/:id/applied-status", requireAuth, appliedStatusController);
// router.get("/profile/:profileId", requireAuth, getProfileAppliedJobsController);

export default router;
