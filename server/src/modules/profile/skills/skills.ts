import express from "express";
import { skillsController } from "./skills_controller.ts";
import { requireAuth } from "../../../shared/middleware/auth_middleware.ts";

const router = express.Router();

router.get("/", skillsController.getAll);
router.post("/", requireAuth, skillsController.create);
router.delete("/", requireAuth, skillsController.delete);

export default router;
