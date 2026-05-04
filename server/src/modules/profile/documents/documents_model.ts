import prisma from "@/shared/lib/db.ts";
import type { MaritimeDocument } from "@prisma/client";

export const documentsModel = {
  findAllByProfileId: async (profileId: string) => {
    const [data, total] = await Promise.all([
      prisma.maritimeDocument.findMany({
        where: { profileId },
      }),
      prisma.maritimeDocument.count({
        where: { profileId },
      }),
    ]);

    return { data, total };
  },

  create: async (profileId: string, data: MaritimeDocument) => {
    return prisma.maritimeDocument.create({
      data: {
        ...data,
        profileId,
      },
    });
  },

  delete: async (profileId: string, id: string) => {
    return prisma.maritimeDocument.delete({
      where: { profileId, id },
    });
  },
};
