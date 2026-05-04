import type { Profile } from "@prisma/client";

export type CreateProfileDTO = Omit<Profile, "id" | "createdAt" | "updatedAt">;
export type UpdateProfileDTO = Partial<
  Omit<Profile, "id" | "userId" | "createdAt" | "updateAt">
>;
