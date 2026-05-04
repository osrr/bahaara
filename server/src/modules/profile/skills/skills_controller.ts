import express from "express";
import {
  RequestError,
  respondWithError,
} from "../../../shared/utils/error_handler.ts";
import { skillsServices, profileSkillsServices } from "./skills_services.ts";
import type { AddProfileSkillDTO } from "../../../types.js";
import config from "../../../shared/config/config.ts";
import type { Skill } from "@prisma/client";
import { asyncHandler } from "@/shared/utils/async_handler.ts";
import type { Req, Res } from "@/shared/types/express.js";
import { skillsModel } from "./skills_model.ts";

export const profileSkillsController = {
  getAllByProfileId: asyncHandler(async (req: Req, res: Res) => {
    const profileId = req.params.profileId;

    if (profileId === "")
      throw new RequestError("profileId cannot be empty", 400);

    const skills = await profileSkillsServices.fetchAllByProfileId(
      profileId as string,
    );

    return res.status(200).json(skills);
  }),

  create: asyncHandler(async (req: Req, res: Res) => {
    const profileId = req.params.profileId;
    const { skillName, skillLevel } = req.body;

    if (profileId === "")
      throw new RequestError("profileId cannot be empty", 400);

    if (skillName === "" || skillLevel === "")
      throw new RequestError("skill name or level cannot be empty", 400);

    const skill = await profileSkillsServices.create(profileId as string, {
      skillName,
      level: skillLevel,
    });

    // return res.status(201).json(skill);
    // why am I sending a different object investigate later
    return res.status(201).json({ object: { skillName, skillLevel } });
  }),

  delete: asyncHandler(async (req: Req, res: Res) => {
    const { profileId, skillId } = req.params;

    if (profileId === "" || skillId === "")
      throw new RequestError("profileId or skillId cannot be empty", 400);

    await profileSkillsServices.delete(profileId as string, skillId as string);

    return res
      .status(200)
      .json({ message: `profile skill with id: ${skillId} has been deleted` });
  }),
};

export const skillsController = {
  getAll: asyncHandler(async (req: Req, res: Res) => {
    const skills = await skillsModel.findMany({});

    console.log("skills:", skills);

    return res.status(200).json(skills);
  }),

  create: asyncHandler(async (req: Req, res: Res) => {
    const { name } = req.body;
    const skill = skillsServices.create({ name } as Skill);
    return res.status(201).json(skill);
  }),

  delete: asyncHandler(async (req: Req, res: Res) => {
    const skillId = req.params.skillId;

    if (!skillId) throw new RequestError("skillId cannot be empty", 400);

    await skillsServices.delete(skillId as string);
    return res.status(204).json({ message: "skill deleted successfully" });
  }),
};
