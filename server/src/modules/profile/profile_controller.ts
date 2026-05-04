import express from "express";
import { profileServices } from "./profile_services.ts";
import type { Profile } from "@prisma/client";
import { RequestError } from "@/shared/utils/error_handler.ts";
import { asyncHandler } from "@/shared/utils/async_handler.ts";
import type { Req, Res } from "@/shared/types/express.js";

export const profileController = {
  getContext: asyncHandler(async (req: Req, res: Res) => {
    const { id } = req.params;
    const user = req.user;

    if (id === "")
      throw new RequestError("profile_context: requires an id", 400);

    const context = await profileServices.getProfileContext(id as string, user);

    return res.status(200).json(context);
  }),

  getById: asyncHandler(async (req: Req, res: Res) => {
    const { id } = req.params;

    if (!id) throw new RequestError("profile: id cannot be empty", 400);

    const profile = await profileServices.getById(id as string);

    return res.status(200).json(profile);
  }),

  getByUserId: asyncHandler(async (req: Req, res: Res) => {
    const userId = req.params.userId;

    if (!userId) {
      return res.status(400).json({ message: "User ID is required" });
    }

    const profile = await profileServices.getByUserId(userId as string);

    return res.status(200).json(profile);
  }),

  create: asyncHandler(async (req: Req, res: Res) => {
    const {
      firstName,
      lastName,
      userId,
      dob,
      nationality,
      imageUrl,
      description,
    } = req.body;

    if (!userId) {
      return res.status(400).json({ message: "User ID is required" });
    }

    const profile = {
      userId,
      firstName,
      lastName,
      dob,
      nationality,
      imageUrl,
      description,
    };

    const newProfile = await profileServices.create(profile as Profile);

    return res.status(201).json({ newProfile });
  }),

  update: asyncHandler(async (req: Req, res: Res) => {
    const { id } = req.params;
    const user = req.user;
    const data = req.body;

    if (id === "")
      throw new RequestError("profile_update id cannot be empty", 400);

    const updated = await profileServices.update(id as string, user, data);
    return res.status(200).json(updated);
  }),
};
