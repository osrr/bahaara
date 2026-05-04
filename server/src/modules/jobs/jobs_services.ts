import type { Job, JobApplication, Prisma, Profile } from "@prisma/client";
import { jobsModel } from "./jobs_model.ts";
import { RequestError } from "../../shared/utils/error_handler.ts";
import { recordExists } from "../../shared/utils/supabase.utils.ts";
import { profileModel } from "../profile/profile_model.ts";

// export const getAllJobsServices = async () => {
//   return getAllJobsModel();
// };

export const jobsServices = {
  getPaginatedJobs: async ({
    page,
    position,
    vesselType,
    duration,
    trad_area,
  }: {
    page: number;
    position: string;
    vesselType: string;
    duration: string;
    trad_area: string;
  }) => {
    const limit = 10;
    const skip = (page - 1) * limit;

    const where: Prisma.JobWhereInput = { status: "OPEN" };

    if (position) {
      const parsed = position.split("/");

      where.position = {
        in: parsed,
      };
    }

    if (vesselType) {
      const vessels = vesselType.split("/").map((v) => {
        return {
          type: v,
        };
      });

      where.ship!.OR = vessels;
    }

    if (duration && duration.length > 0) {
      const rangeStrings = duration.split(".");

      const durationFilters = rangeStrings.map((range) => {
        const [min, max] = range.split("/").map(Number);

        return {
          contract_duration: {
            gte: min || 0,
            lte: max || 0,
          },
        };
      });

      where.OR = durationFilters;
    }

    if (trad_area && trad_area.length > 0) {
      const areas = trad_area.split("/");

      where.trad_area = {
        in: areas,
      };
    }

    const { data, total } = await jobsModel.findMany({
      filter: where,
      take: limit,
      skip,
    });

    return {
      data,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  },
};

export const getJobByIdServices = async (id: string) => {
  const job = await jobsModel.findById(id);

  if (!job) throw new RequestError("Job not found", 404);

  return job;
};

export const getJobByIdContextServices = async (
  jobId: string,
  user: Express.Request["user"],
) => {
  const job = await jobsModel.findById(jobId);

  if (!job) throw new RequestError("Job not found", 404);

  const response = {
    job,
    hasApplied: false,
    isOwner: false,
  };

  if (user) {
    const profile = await profileModel.findByUserId(user.userId, {
      applications: { where: { jobId } },
    });

    response.hasApplied = !!profile?.applications.length;
    response.isOwner = job?.company.userId === user.userId;
  }

  return response;
};

export const getAllJobsByCompanyIdServices = async (
  companyId: string,
  take?: number,
  skip?: number,
) => {
  const companyExists = await recordExists("companyProfile", { id: companyId });

  if (!companyExists)
    throw new RequestError("Company does not recordExists", 404);

  const jobs = await jobsModel.findMany({
    filter: { companyId },
    take: take || 10,
    skip: skip || 0,
  });

  return jobs;
};

export const createJobServices = async (job: Job) => {
  const existingCompany = recordExists("companyProfile", { id: job.companyId });

  if (!existingCompany) throw new RequestError("Company doesn't exist", 404);

  const newJob = await jobsModel.create(job);

  return newJob;
};

export const updateJobServices = async (
  id: string,
  user: Express.Request["user"],
  data: Job,
) => {
  const job = await jobsModel.findById(id);

  if (!job) throw new RequestError("Job not found", 404);

  if (job.companyId !== user?.companyId)
    throw new RequestError("Insufficient permissions to edit this job", 403);

  const updatedJob = await jobsModel.update(id, data);

  return updatedJob;
};

export const deleteJobServices = async (
  id: string,
  user: Express.Request["user"],
) => {
  const job = await jobsModel.findById(id);

  if (!job) throw new RequestError("Job already doesn't recordExists", 404);

  if (job.companyId !== user?.companyId)
    throw new RequestError("Insufficient permissions to edit this job", 403);

  return jobsModel.delete(id);
};
