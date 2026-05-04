import express from "express";
import { langsController } from "./lang_controller.ts";

const router = express.Router();

router.get("/", langsController.getAll);
router.post("/", langsController.create);

router.get("/:id", langsController.getById);
router.put("/:id", langsController.update);
router.delete("/:id", langsController.delete);

export default router;
