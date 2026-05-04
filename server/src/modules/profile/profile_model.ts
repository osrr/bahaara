import prisma from "@/shared/lib/db.ts";
import type { Prisma, Profile } from "@prisma/client";

// export const getProfileByUserId = async <
//   T extends Omit<Prisma.ProfileFindUniqueArgs, "where">,
// >(
//   userId: string,
//   options?: Prisma.SelectSubset<T, Omit<Prisma.ProfileFindUniqueArgs, "where">>,
// ) => {
//   return prisma.profile.findUnique({
//     where: { userId },
//     ...(options as object),
//   }) as Promise<Prisma.ProfileGetPayload<T> | null>;
// };

export const profileModel = {
  findById: async (id: string, include?: Prisma.ProfileInclude) => {
    return prisma.profile.findUnique({
      where: { id },
      include: include || { user: { select: { email: true } } },
    });
  },

  findByUserId: async (userId: string, include?: Prisma.ProfileInclude) => {
    return prisma.profile.findUnique({
      where: { userId },
      include: include || { user: { select: { email: true } } },
    });
  },

  create: async (data: Profile) => {
    return prisma.profile.create({
      data: {
        ...data,
      },
    });
  },

  update: async (id: string, data: Profile) => {
    return prisma.profile.update({
      where: { id },
      data,
    });
  },
};
