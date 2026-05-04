import type { User } from "@prisma/client";
import prisma from "../../shared/lib/db.ts";
import type {
  CreateUserDTO,
  PublicUserDTO,
} from "../../shared/types/user.types.ts";

export const createUser = async (newUser: CreateUserDTO) => {
  return prisma.user.create({
    data: {
      email: newUser.email,
      passwordHash: newUser.passwordHash,
      role: newUser.role,
    },
  });
};

export const updateUser = async (id: string, data: Partial<User>) => {
  return prisma.user.update({
    where: {
      id,
    },
    data: {
      ...data,
    },
  });
};

export const getUserByEmail = async (email: string) => {
  return prisma.user.findUnique({
    where: {
      email,
    },
    include: {
      company: { select: { id: true } },
      profile: { select: { id: true } },
    },
  });
};

export const getUserById = async (id: string) => {
  return prisma.user.findUnique({
    where: {
      id,
    },
    select: {
      id: true,
      email: true,
      role: true,
      hasProfile: true,

      profile: { select: { id: true } },
      company: { select: { id: true } },
    },
  });
};
