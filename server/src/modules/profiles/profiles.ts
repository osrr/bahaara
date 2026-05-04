import express from "express";
import { profilesController } from "./profiles_controller.ts";

const router = express.Router();

router.get("/", profilesController.getPaginated);

export default router;
