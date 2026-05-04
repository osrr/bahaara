import type {
  CompanyProfile,
  Job,
  JobApplication,
  Prisma,
} from "@prisma/client";
import { updateUser } from "@/modules/auth/auth_model.ts";
// import {
//   createCompanyProfileModel,
//   deleteCompanyModel,
//   getAllCompanyProfilesModel,
//   getCompanyProfileByIdModel,
//   getCompanyProfileByUserIdModel,
//   updateCompanyProfileModel,
// } from "./companies_model.ts";
import { recordExists } from "../../shared/utils/supabase.utils.ts";
import { RequestError } from "@/shared/utils/error_handler.ts";
import { transformCompany, type CompanyProfileDTO } from "./companies_utils.ts";
import { jobsModel } from "../jobs/jobs_model.ts";
import { companiesModel } from "./companies_model.ts";

export const companiesServices = {
  getPaginatedCompanies: async ({ page }: { page: number }) => {
    const limit = 10;
    const skip = (page - 1) * limit;

    const where: Prisma.CompanyProfileWhereInput = { status: "ACTIVE" };

    const { data, total } = await companiesModel.findMany({
      where,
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

  getById: async (id: string) => {
    const company = await companiesModel.findById(id);

    if (!company) throw new RequestError(`Company not found`, 404);

    return company;
  },

  getByUserId: async (userId: string) => {
    const company = await companiesModel.findByUserId(userId);

    if (!company) throw new RequestError("Company not found", 404);

    return company;
  },

  getCompanyContext: async (
    companyId: string,
    user: Express.Request["user"],
  ) => {
    const company = await companiesModel.findById(companyId);

    if (!company) throw new RequestError("Company not found", 404);

    const isOwner = user ? company.userId === user.userId : false;
    const { data: rawJobs, total } = await jobsModel.findMany({
      filter: { companyId },
      include: {
        ship: true,
        applications: isOwner
          ? {
              include: {
                profile: {
                  include: {
                    user: {
                      select: {
                        email: true,
                      },
                    },
                  },
                },
              },
            }
          : false,
      },
    });

    type JobWithApplications = Job & { applications?: JobApplication[] };
    const response: {
      company: CompanyProfileDTO;
      jobs: JobWithApplications[];
      isOwner: boolean;
    } = {
      company: transformCompany(company),
      jobs: (rawJobs || []) as JobWithApplications[],
      isOwner,
    };

    return response;
  },

  create: async (data: CompanyProfile) => {
    const existingCompany = await companiesModel.findByUserId(data.userId);

    if (existingCompany) throw new RequestError("Company already exists", 409);

    const company = await companiesModel.create(data);

    await updateUser(data.userId, {
      hasProfile: true,
    });

    return company;
  },

  update: async (id: string, data: CompanyProfile) => {
    const existingCompany = await recordExists("companyProfile", { id });

    if (!existingCompany) throw new RequestError("Company not found", 404);

    const updated = await companiesModel.update(id, data);

    return updated;
  },

  delete: async (id: string) => {
    const company = await companiesModel.findById(id);

    if (!company) throw new RequestError("Company not found", 404);

    return companiesModel.delete(id);
  },
};
