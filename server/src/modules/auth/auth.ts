import express from "express";
import {
  loginController,
  logoutController,
  meController,
  registerController,
} from "./auth_controller.ts";
import { requireAuth } from "../../shared/middleware/auth_middleware.ts";

const router = express.Router();

router.post("/register", registerController);
router.post("/login", loginController);
router.post("/logout", logoutController);

router.get("/me", requireAuth, meController);

export default router;
