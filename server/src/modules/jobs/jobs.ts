import express from "express";
import { jobsController } from "./jobs_controller.ts";
import {
  optionalAuth,
  requireAuth,
} from "../../shared/middleware/auth_middleware.ts";
import { applicationsController } from "../applications/applications_controller.ts";

const router = express.Router();

router.get("/", jobsController.getPaginatedJobs);

router.post("/", requireAuth, jobsController.create);

router.get("/:id", jobsController.getJobById);
router.get("/:id/context", optionalAuth, jobsController.getJobContext);

router.put("/:id", requireAuth, jobsController.update);

router.delete("/:id", requireAuth, jobsController.delete);

router.post("/:id/apply", requireAuth, applicationsController.apply);
router.get(
  "/:id/applicants",
  requireAuth,
  applicationsController.getApplicants,
);

export default router;
