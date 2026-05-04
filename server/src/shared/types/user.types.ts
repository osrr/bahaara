import type { User } from "@prisma/client";

export type CreateUserDTO = Omit<User, "id" | "createdAt" | "updatedAt">;
export type PublicUserDTO = Omit<User, "passwordHash">;
export type LoginDTO = {
  email: string;
  password: string;
};
