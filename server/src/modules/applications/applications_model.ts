import prisma from "@/shared/lib/db.ts";
import { Prisma, type JobApplication } from "@prisma/client";

export const applicationsModel = {
  apply: async (jobId: string, profileId: string, data: JobApplication) => {
    return prisma.jobApplication.create({
      data: {
        ...data,
        jobId,
        profileId,
      },
      include: {
        company: {
          select: {
            userId: true,
          },
        },
      },
    });
  },

  findMany: async ({
    where,
    include,
    select,
    skip,
    take,
  }: {
    where?: Prisma.JobApplicationWhereInput;
    include?: Prisma.JobApplicationInclude;
    select?: Prisma.JobApplicationSelect;
    skip?: number;
    take?: number;
  }) => {
    const [data, total] = await Promise.all([
      prisma.jobApplication.findMany({
        ...(where && { where }),
        ...(include && { include }),
        ...(select && { select }),
        ...(skip !== undefined && { skip }),
        ...(take !== undefined && { take }),
      }),
      prisma.jobApplication.count({
        ...(where && { where }),
      }),
    ]);

    return { data, total };
  },

  findById: async (
    id: string,
    {
      include,
    }: {
      where?: Prisma.JobApplicationWhereUniqueInput;
      include?: Prisma.JobApplicationInclude;
    },
  ) => {
    return prisma.jobApplication.findUnique({
      where: { id },
      ...(include && { include }),
    });
  },

  update: async ({
    where,
    data,
  }: {
    where: Prisma.JobApplicationWhereUniqueInput;
    data: Prisma.JobApplicationUpdateInput;
  }) => {
    return prisma.jobApplication.update({
      where,
      data,
    });
  },
};

// export const getJobApplicationsModel = async <
//   T extends Prisma.JobApplicationFindManyArgs,
// >(
//   options?: Prisma.SelectSubset<T, Prisma.JobApplicationFindManyArgs>,
// ) => {
//   return prisma.jobApplication.findMany({ ...(options as object) });
// };

// export const getProfileAppliedJobsModel = async (profileId: string) => {
//   return prisma.jobApplication.findMany({
//     where: {
//       profileId,
//     },
//     include: {
//       job: {
//         include: {
//           company: {
//             select: {
//               name: true,
//               address: true,
//             },
//           },
//         },
//       },
//     },
//   });
// };
