import type { Experience } from "@prisma/client";
import { experiencesModel } from "./experience_model.ts";
import { RequestError } from "../../../shared/utils/error_handler.ts";
import { profileModel } from "../profile_model.ts";

export const experiencesServices = {
  getAllByProfileId: async (
    profileId: string,
    user: Express.Request["user"],
  ) => {
    const profile = await profileModel.findById(profileId);

    if (!profile) throw new RequestError("Profile not found", 404);

    const { data, total } = await experiencesModel.findMany({
      where: { profileId },
      include: {
        ship: true,
      },
    });

    const isOwner = profile.userId === user?.userId;

    return {
      data,
      meta: {
        isOwner,
        total,
      },
    };
  },

  create: async (
    profileId: string,
    user: Express.Request["user"],
    data: Experience,
  ) => {
    const profile = await profileModel.findById(profileId);

    if (!profile) throw new RequestError("Profile not found", 404);

    if (profile.userId !== user?.userId)
      throw new RequestError("Permission denied", 403);

    const experience = await experiencesModel.create(profileId, data);

    return experience;
  },

  delete: async (experienceId: string, user: Express.Request["user"]) => {
    const experience = await experiencesModel.fetchById(experienceId);

    if (!experience) throw new RequestError("experience not found", 404);

    if (experience.profileId !== user?.profileId)
      throw new RequestError("Permission denied", 403);

    return experiencesModel.delete(experienceId);
  },
};
