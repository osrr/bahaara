import express from "express";
import { certificatesServices } from "./certificate_services.ts";
import type { Certificate } from "@prisma/client";
import { RequestError } from "@/shared/utils/error_handler.ts";
import { asyncHandler } from "@/shared/utils/async_handler.ts";
import type { Req, Res } from "@/shared/types/express.js";

export const certificatesController = {
  getAllByProfileId: asyncHandler(async (req: Req, res: Res) => {
    const profileId = req.params.profileId;
    const user = req.user;

    if (!profileId) throw new RequestError("profileId cannot be empty", 400);

    const response = await certificatesServices.getAllByProfileId(
      profileId as string,
      user,
    );

    return res.status(200).json(response);
  }),

  create: asyncHandler(async (req: Req, res: Res) => {
    const profileId = req.params.profileId;
    const data = req.body;

    if (!profileId) {
      throw new RequestError("profileId cannot be empty", 400);
    }

    if (!data.name) {
      throw new RequestError("certificate name cannot be empty", 400);
    }

    const certificate = await certificatesServices.create(
      profileId as string,
      data,
    );

    return res.status(201).json(certificate);
  }),

  delete: asyncHandler(async (req: Req, res: Res) => {
    const certificateId = req.params.certificateId;

    if (!certificateId) {
      throw new RequestError("certificateId cannot be empty", 400);
    }

    await certificatesServices.delete(certificateId as string);

    return res
      .status(204)
      .json({ message: "certificate deleted successfully" });
  }),
};
