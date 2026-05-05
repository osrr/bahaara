import express from "express";

// routes
import statusRouter from "../modules/status/status.ts";
import authRouter from "../modules/auth/auth.ts";
import notificationRouter from "../modules/notifications/notification.ts";
import storageRouter from "../modules/storage/storage.ts";
import companiesRouter from "../modules/companies/companies.ts";
import jobsRouter from "../modules/jobs/jobs.ts";
import applicationsRouter from "../modules/applications/applications.ts";
import profileRouter from "../modules/profile/profile.ts";
import profilesRouter from "../modules/profiles/profiles.ts";
import skillsRouter from "../modules/profile/skills/skills.ts";
import langRouter from "../modules/profile/langs/lang.ts";
import shipsRouter from "../modules/ships/ships.ts";

const router = express.Router();

router.use("/status", statusRouter);

router.use("/auth", authRouter);
router.use("/notifications", notificationRouter);
router.use("/storage", storageRouter);

router.use("/companies", companiesRouter);

router.use("/jobs", jobsRouter);
router.use("/applications", applicationsRouter);

router.use("/profile", profileRouter);
router.use("/profiles", profilesRouter);

router.use("/skills", skillsRouter);
router.use("/langs", langRouter);

router.use("/ships", shipsRouter);

export default router;
