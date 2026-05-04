import express from "express";
import { RequestError } from "@/shared/utils/error_handler.ts";
import { asyncHandler } from "@/shared/utils/async_handler.ts";
import type { Req, Res } from "@/shared/types/express.js";
import { experiencesServices } from "./experience_services.ts";

export const experiencesController = {
  getAllByProfileId: asyncHandler(async (req: Req, res: Res) => {
    const profileId = req.params.profileId;
    const user = req.user;

    if (!profileId) {
      throw new RequestError("profileId cannot be empty", 400);
    }

    const response = await experiencesServices.getAllByProfileId(
      profileId as string,
      user,
    );

    return res.status(200).json(response);
  }),

  create: asyncHandler(async (req: Req, res: Res) => {
    const profileId = req.params.profileId;
    const data = req.body;
    const user = req.user;

    if (!profileId) {
      throw new RequestError("profileId cannot be empty", 400);
    }

    const experience = await experiencesServices.create(
      profileId as string,
      user,
      data,
    );

    return res.status(201).json(experience);
  }),

  delete: asyncHandler(async (req: Req, res: Res) => {
    const experienceId = req.params.experienceId;
    const user = req.user;

    if (!experienceId) {
      throw new RequestError("experienceId cannot be empty", 400);
    }

    await experiencesServices.delete(experienceId as string, user);

    return res.status(204).json({ message: "experience deleted successfully" });
  }),
};
