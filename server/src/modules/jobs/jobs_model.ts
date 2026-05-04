import type { Job, JobApplication, Prisma } from "@prisma/client";
import prisma from "../../shared/lib/db.ts";

export const jobsModel = {
  async findMany({
    filter,
    include,
    skip,
    take,
  }: {
    filter?: Prisma.JobWhereInput;
    include?: Prisma.JobInclude;
    skip?: number;
    take?: number;
  }) {
    const [data, total] = await Promise.all([
      prisma.job.findMany({
        ...(filter && { where: filter }),
        ...(skip !== undefined && { skip }),
        ...(take !== undefined && { take }),
        include: include || { company: true, ship: true, _count: true },
        orderBy: { createdAt: "desc" },
      }),
      prisma.job.count({
        ...(filter && { where: filter }),
      }),
    ]);

    return { data, total };
  },

  async findById(id: string) {
    return prisma.job.findUnique({
      where: { id },
      include: { company: true, ship: true },
    });
  },

  async getJobContext(id: string, userId: string) {
    return prisma.job.findUnique({
      where: { id },
      include: {
        applications: { where: { profile: { userId } } },
        _count: { select: { applications: true } },
      },
    });
  },

  async create(data: Job) {
    return prisma.job.create({
      data: { ...data },
    });
  },

  async update(id: string, data: Job) {
    return prisma.job.update({
      where: { id },
      data: { ...data },
    });
  },

  async delete(id: string) {
    return prisma.job.delete({
      where: { id },
    });
  },
};

// export const getAllJobsModel = async () => {
//   return prisma.job.findMany({
//     include: {
//       company: true,
//       ship: true,
//     },
//   });
// };

// export const getAllJobsByCompanyIdModel = async <
//   T extends Prisma.JobFindManyArgs,
// >(
//   companyId: string,
//   options?: Prisma.SelectSubset<T, Omit<Prisma.JobFindManyArgs, "where">>,
// ) => {
//   return prisma.job.findMany({
//     where: {
//       companyId,
//     },
//     ...(options as object),
//   }) as Promise<Prisma.JobGetPayload<T> | null>;
// };

// export const getJobByIdModel = async (id: string) => {
//   return prisma.job.findUnique({
//     where: {
//       id,
//     },
//     include: {
//       company: true,
//       ship: true,
//     },
//   });
// };

// export const createJobModel = async (job: Job) => {
//   return prisma.job.create({
//     data: {
//       ...job,
//       companyId: job.companyId,
//     },
//   });
// };

// export const updateJobModel = async (id: string, data: Job) => {
//   return prisma.job.update({
//     where: {
//       id,
//     },
//     data: {
//       ...data,
//     },
//   });
// };

// export const deleteJobModel = async (id: string) => {
//   return prisma.job.delete({
//     where: {
//       id,
//     },
//   });
// };
