import express from "express";
import { profileController } from "./profile_controller.ts";
import {
  optionalAuth,
  requireAuth,
} from "../../shared/middleware/auth_middleware.ts";
import { educationController } from "./educations/education_controller.ts";
import { profileSkillsController } from "./skills/skills_controller.ts";
import { certificatesController } from "./certificates/certificates_controller.ts";
import { documentsController } from "./documents/documents_controller.ts";
import { profileLangsController } from "./langs/lang_controller.ts";
import { experiencesController } from "./experience/experience_controller.ts";

const router = express.Router();

router.post("/", requireAuth, profileController.create);

// router.get("/:userId", getUserProfileController);

router.get("/:id", optionalAuth, profileController.getById);
router.get("/:id/context", optionalAuth, profileController.getContext);
router.put("/:id", requireAuth, profileController.update);

router.get("/:profileId/docs", documentsController.getAllByProfileId);
router.post("/:profileId/docs", requireAuth, documentsController.create);
router.delete(
  "/:profileId/docs/:docId",
  requireAuth,
  documentsController.delete,
);

// languages
router.get("/:profileId/langs", profileLangsController.getAllByProfileId);
router.post("/:profileId/langs", requireAuth, profileLangsController.create);
router.delete(
  "/:profileId/langs/:languageId",
  requireAuth,
  profileLangsController.delete,
);

// education
router.get("/:profileId/education", educationController.getAllByProfileId);
router.post("/:profileId/education", requireAuth, educationController.create);
router.delete(
  "/:profileId/education/:educationId",
  requireAuth,
  educationController.delete,
);

// skills
router.get("/:profileId/skills", profileSkillsController.getAllByProfileId);
router.post("/:profileId/skills", requireAuth, profileSkillsController.create);
router.delete(
  "/:profileId/skills/:skillId",
  requireAuth,
  profileSkillsController.delete,
);

// certificates
router.get(
  "/:profileId/certificates",
  optionalAuth,
  certificatesController.getAllByProfileId,
);
router.post(
  "/:profileId/certificates",
  requireAuth,
  certificatesController.create,
);
router.delete(
  "/:profileId/certificates/:certificateId",
  requireAuth,
  certificatesController.delete,
);

// experiences
router.get("/:profileId/experiences", experiencesController.getAllByProfileId);
router.post(
  "/:profileId/experiences",
  requireAuth,
  experiencesController.create,
);
router.delete(
  "/:profileId/experiences/:experienceId",
  requireAuth,
  experiencesController.delete,
);

export default router;
