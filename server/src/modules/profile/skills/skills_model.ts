import prisma from "@/shared/lib/db.ts";
import type { Prisma, ProfileSkill, Skill } from "@prisma/client";

export const profileSkillsModel = {
  fetchAllByProfileId: async (profileId: string) => {
    return prisma.profileSkill.findMany({
      where: { profileId },
      include: { skill: { select: { name: true, id: true } } },
    });
  },

  fetchById: async (profileId: string, skillId: string) => {
    return prisma.profileSkill.findUnique({
      where: { profileId_skillId: { profileId, skillId } },
      include: { skill: { select: { name: true, id: true } } },
    });
  },

  create: async (profileId: string, skill: ProfileSkill) => {
    return prisma.profileSkill.create({
      data: {
        ...skill,
        profileId,
      },
    });
  },

  delete: async (profileId: string, skillId: string) => {
    return prisma.profileSkill.delete({
      where: {
        profileId_skillId: {
          profileId,
          skillId,
        },
      },
    });
  },
};

export const skillsModel = {
  findMany: async ({
    where,
    include,
    skip,
    take,
  }: {
    where?: Prisma.SkillWhereInput;
    include?: Prisma.SkillInclude;
    skip?: number;
    take?: number;
  }) => {
    const [data, total] = await Promise.all([
      prisma.skill.findMany({
        ...(where && { where }),
        ...(skip !== undefined && { skip }),
        ...(take !== undefined && { take }),
        ...(include !== undefined && { include }),
      }),
      prisma.skill.count({
        ...(where && { where }),
      }),
    ]);

    return { data, total };
  },

  fetchById: async (id: string) => {
    return prisma.skill.findUnique({
      where: { id },
    });
  },

  fetchByName: async (name: string) => {
    return prisma.skill.findUnique({
      where: { name },
    });
  },

  create: async (skill: Skill) => {
    return prisma.skill.upsert({
      where: { name: skill.name },
      update: {},
      create: { ...skill },
    });
  },

  delete: async (id: string) => {
    return prisma.skill.delete({
      where: { id },
    });
  },
};
