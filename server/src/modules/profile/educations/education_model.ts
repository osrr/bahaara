import prisma from "@/shared/lib/db.ts";
import type { Education } from "@prisma/client";

export const educationModel = {
  findAllByProfileId: async (profileId: string) => {
    return prisma.education.findMany({
      where: { profileId },
    });
  },

  findById: async (educationId: string) => {
    return prisma.education.findUnique({
      where: { id: educationId },
    });
  },

  create: async (profileId: string, data: Education) => {
    return prisma.education.create({
      data: { ...data, profileId },
    });
  },

  delete: async (profileId: string, educationId: string) => {
    return prisma.education.delete({
      where: { profileId, id: educationId },
    });
  },
};
