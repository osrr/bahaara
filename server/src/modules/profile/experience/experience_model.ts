import prisma from "@/shared/lib/db.ts";
import type { Experience, Prisma } from "@prisma/client";

// export const getProfileExperiencesModel = async (profileId: string) => {
//   return prisma.experience.findMany({
//     where: {
//       profileId,
//     },
//     include: {
//       ship: true,
//     },
//   });
// };

export const experiencesModel = {
  findMany: async ({
    where,
    include,
    skip,
    take,
  }: {
    where?: Prisma.ExperienceWhereInput;
    include?: Prisma.ExperienceInclude;
    skip?: number;
    take?: number;
  }) => {
    const [data, total] = await Promise.all([
      prisma.experience.findMany({
        ...(where && { where }),
        ...(skip !== undefined && { skip }),
        ...(take !== undefined && { take }),
        ...(include !== undefined && { include }),
      }),
      prisma.experience.count({
        ...(where && { where }),
      }),
    ]);

    return { data, total };
  },

  fetchById: async (
    experienceId: string,
    include?: Prisma.ExperienceInclude,
  ) => {
    return prisma.experience.findUnique({
      where: { id: experienceId },
      ...(include && { include }),
    });
  },

  create: async (profileId: string, data: Experience) => {
    return prisma.experience.create({
      data: { ...data, profileId },
    });
  },

  delete: async (experienceId: string) => {
    return prisma.experience.delete({
      where: { id: experienceId },
    });
  },

  // add update later if required
};
