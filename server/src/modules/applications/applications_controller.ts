import {
  RequestError,
  respondWithError,
} from "@/shared/utils/error_handler.ts";
import express from "express";
import { applicationsServices } from "./applications_services.ts";
import { recordExists } from "@/shared/utils/supabase.utils.ts";
import { asyncHandler } from "@/shared/utils/async_handler.ts";
import type { Req, Res } from "@/shared/types/express.js";

export const applicationsController = {
  apply: asyncHandler(async (req: Req, res: Res) => {
    const { id } = req.params;
    const data = req.body;
    const user = req.user;

    if (id === "" || data.profileId === "")
      throw new RequestError(
        "job id or profileId are empty, both id's are required",
        400,
      );

    const response = await applicationsServices.apply(user, {
      jobId: id as string,
      profileId: data.profileId,
      data,
    });

    return res.status(201).json(response);
  }),

  getAll: asyncHandler(async (req: Req, res: Res) => {
    const { profileId } = req.params;
    const user = req.user;

    if (profileId === "")
      throw new RequestError("profile id cannot be empty", 400);

    // console.log(`CALLED ${getProfileAppliedJobsController.name}`);

    const response = await applicationsServices.getProfileAppliedJobs(
      profileId as string,
      user,
    );
    return res.status(200).json(response);
  }),

  getApplicants: asyncHandler(async (req: Req<{ id: string }>, res: Res) => {
    const user = req.user;
    const params = req.params;
    const { page } = req.query;

    if (!params.id || !user?.userId) {
      throw new RequestError("job id or user Id is empty", 400);
    }

    const response = await applicationsServices.getApplicants(user, params.id, {
      page,
    });

    return res.status(200).json(response);
  }),

  getById: asyncHandler(async (req: Req<{ id: string }>, res: Res) => {
    const user = req.user;
    const params = req.params;

    if (!params.id || !user?.userId) {
      throw new RequestError("application id or user id is empty", 400);
    }

    const response = await applicationsServices.getById(user, params.id);

    return res.status(200).json(response);
  }),
};

export const appliedStatusController = async (
  req: express.Request<{ profileId: string; jobId: string }>,
  res: express.Response,
) => {
  const { profileId, jobId } = req.params;

  if (profileId === "" || jobId === "")
    throw new RequestError("profile id or jobId cannot be empty", 400);

  try {
    const applied = await recordExists("jobApplication", { profileId, jobId });
    if (!applied) return res.status(200).json(false);

    return res.status(200).json(true);
  } catch (err) {
    respondWithError(res, err);
  }
};
