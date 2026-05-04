import prisma from "@/shared/lib/db.ts";
import type { Language, Prisma, ProfileLanguage } from "@prisma/client";

export const profileLangsModel = {
  fetchById: async (profileId: string, languageId: string) => {
    return prisma.profileLanguage.findUnique({
      where: { profileId_languageId: { profileId, languageId } },
    });
  },

  fetchAllByProfileId: async (profileId: string) => {
    return prisma.profileLanguage.findMany({
      where: { profileId },
      include: { language: { select: { name: true } } },
    });
  },

  create: async (profileId: string, data: ProfileLanguage) => {
    return prisma.profileLanguage.create({
      data: {
        ...data,
        profileId,
      },
    });
  },

  delete: async (profileId: string, languageId: string) => {
    return prisma.profileLanguage.delete({
      where: { profileId_languageId: { profileId, languageId } },
    });
  },
};

export const langsModel = {
  findMany: async ({
    where,
    include,
    skip,
    take,
  }: {
    where?: Prisma.LanguageWhereInput;
    include?: Prisma.LanguageInclude;
    skip?: number;
    take?: number;
  }) => {
    const [data, total] = await Promise.all([
      prisma.language.findMany({
        ...(where && { where }),
        ...(skip !== undefined && { skip }),
        ...(take !== undefined && { take }),
        ...(include !== undefined && { include }),
      }),
      prisma.language.count({
        ...(where && { where }),
      }),
    ]);

    return { data, total };
  },

  fetchById: async (id: string) => {
    return prisma.language.findUnique({
      where: { id },
    });
  },

  fetchByName: async (name: string) => {
    return prisma.language.findUnique({
      where: { name },
    });
  },

  create: async (data: Language) => {
    return prisma.language.create({
      data: { ...data },
    });
  },

  update: async (id: string, data: Language) => {
    return prisma.language.update({
      where: { id },
      data: { ...data },
    });
  },

  delete: async (id: string) => {
    return prisma.language.delete({
      where: { id },
    });
  },
};
