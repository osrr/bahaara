import express from "express";
import { companiesController } from "./companies_controller.ts";
import {
  optionalAuth,
  requireAuth,
} from "../../shared/middleware/auth_middleware.ts";

const router = express.Router();

router.get("/", companiesController.getAllCompanies);

router.post("/", requireAuth, companiesController.create);

router.get("/user/:userId", companiesController.getCompanyByUserId);
router.get(
  "/:companyId/context",
  optionalAuth,
  companiesController.getCompanyContext,
);

router.get("/:id", companiesController.getCompanyById);

router.put("/:id", requireAuth, companiesController.update);

router.delete("/:id", requireAuth, companiesController.delete);

export default router;
