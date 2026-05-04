import express from "express";
import { educationServices } from "./education_services.ts";
import type { Education } from "@prisma/client";
import {
  RequestError,
  respondWithError,
} from "@/shared/utils/error_handler.ts";
import { asyncHandler } from "@/shared/utils/async_handler.ts";
import type { Req, Res } from "@/shared/types/express.js";

export const educationController = {
  getAllByProfileId: asyncHandler(async (req: Req, res: Res) => {
    const profileId = req.params.profileId;

    if (profileId === "") {
      throw new RequestError(
        "Profile_Controller: profileId cannot be empty",
        400,
      );
    }

    const educations = await educationServices.findAllByProfileId(
      profileId as string,
    );

    return res.status(200).json(educations);
  }),

  create: asyncHandler(async (req: Req, res: Res) => {
    const profileId = req.params.profileId;
    const { institution, degree, startDate, endDate } = req.body;

    if (profileId === "")
      throw new RequestError("profileId cannot be empty", 400);

    if (institution === "" || degree === "") {
      throw new RequestError("institution or degree cannot be empty", 400);
    }

    const education = await educationServices.create(
      profileId as string,
      { profileId, institution, degree, startDate, endDate } as Education,
    );
    return res.status(201).json(education);
  }),

  delete: asyncHandler(async (req: Req, res: Res) => {
    const { profileId, educationId } = req.params;

    if (profileId === "" || educationId === "") {
      throw new RequestError(
        "Education_Controller: profileId or educationId cannot be empty",
        400,
      );
    }

    await educationServices.delete(profileId as string, educationId as string);

    return res.status(204).json();
  }),
};
