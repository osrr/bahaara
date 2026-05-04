import express from "express";
import {
  RequestError,
  respondWithError,
} from "../../shared/utils/error_handler.ts";
import {
  createJobServices,
  deleteJobServices,
  getAllJobsByCompanyIdServices,
  // getAllJobsServices,
  getJobByIdContextServices,
  getJobByIdServices,
  jobsServices,
  updateJobServices,
} from "./jobs_services.ts";
import type { Job } from "@prisma/client";
import { jobsModel } from "./jobs_model.ts";
import { asyncHandler } from "@/shared/utils/async_handler.ts";
import type { Req, Res } from "@/shared/types/express.js";

export const jobsController = {
  getPaginatedJobs: asyncHandler(
    async (
      req: Req<
        undefined,
        undefined,
        undefined,
        {
          page: number;
          position: string;
          vesselType: string;
          duration: string;
          trad_area: string;
        }
      >,
      res: Res,
    ) => {
      const { page, position, vesselType, duration, trad_area } = req.query;

      // console.log("Paginated Jobs:", {
      //   position,
      //   vesselType,
      //   duration,
      //   trad_area,
      // });

      const result = await jobsServices.getPaginatedJobs({
        page: Number(page) || 1,
        position: position as string,
        vesselType: vesselType as string,
        duration: duration as string,
        trad_area: trad_area as string,
      });

      return res.status(200).json(result);
    },
  ),

  getAllJobsByCompanyId: asyncHandler(async (req: Req, res: Res) => {
    const { companyId } = req.params;

    if (companyId === "")
      throw new RequestError("companyId cannot be empty", 400);

    const jobs = await getAllJobsByCompanyIdServices(companyId as string);
    return res.status(200).json(jobs);
  }),

  getJobContext: asyncHandler(async (req: Req, res: Res) => {
    const { id } = req.params;
    const user = req.user;

    if (id === "") throw new RequestError("id cannot be empty", 400);

    const job = await getJobByIdContextServices(id as string, user);
    return res.status(200).json(job);
  }),

  getJobById: asyncHandler(async (req: Req, res: Res) => {
    const { id } = req.params;

    if (!id) throw new RequestError("id cannot be empty", 400);

    const job = await getJobByIdServices(id as string);

    return res.status(200).json(job);
  }),

  create: asyncHandler(async (req: Req, res: Res) => {
    const data: Job = req.body;

    if (data.position === "") {
      throw new RequestError("Job missing fields data", 400);
    }

    const newJob = await createJobServices(data);
    return res.status(201).json(newJob);
  }),
  update: asyncHandler(async (req: Req, res: Res) => {
    const { id } = req.params;
    const data: Job = req.body;
    const user = req.user;

    if (id === "") throw new RequestError("job id cannot be empty", 400);

    const updatedJob = await updateJobServices(id as string, user, data);
    return res.status(200).json(updatedJob);
  }),
  delete: asyncHandler(async (req: Req, res: Res) => {
    const { id } = req.params;
    const user = req.user;

    if (id === "") throw new RequestError("job id cannot be empty", 400);

    await deleteJobServices(id as string, user);
    return res.status(203).json({ message: "deleted job successfuly" });
  }),
};
