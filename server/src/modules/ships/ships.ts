import express from "express";
import { shipController } from "./ships_controller.ts";
import { requireAuth } from "../../shared/middleware/auth_middleware.ts";

const router = express.Router();

router.get("/", shipController.getAll);

router.post("/", requireAuth, shipController.create);

router.get("/search", shipController.searchByNameOrIMO);

router.get("/:id", shipController.getById);

router.put("/:id", requireAuth, shipController.update);

router.delete("/:id", requireAuth, shipController.delete);

export default router;
