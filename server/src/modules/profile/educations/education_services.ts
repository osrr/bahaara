import type { Education } from "@prisma/client";
import { educationModel } from "./education_model.ts";
import { RequestError } from "../../../shared/utils/error_handler.ts";
import { profileModel } from "../profile_model.ts";

export const educationServices = {
  findAllByProfileId: async (profileId: string) => {
    const profile = await profileModel.findById(profileId);

    if (!profile) throw new RequestError("Profile not found", 404);

    const educations = await educationModel.findAllByProfileId(profileId);

    return educations;
  },

  create: async (profileId: string, data: Education) => {
    const profile = await profileModel.findById(profileId);

    if (!profile) throw new RequestError("Profile not found", 404);

    const existingEducation = await educationModel.findById(data.id ?? "");

    if (existingEducation)
      throw new RequestError("Education already recordExists", 403);

    const education = await educationModel.create(profileId, data);

    return education;
  },

  delete: async (profileId: string, educationId: string) => {
    const profile = await profileModel.findById(profileId);
    if (!profile) throw new RequestError("Profile not found", 404);

    const education = await educationModel.findById(educationId);
    if (!education) throw new RequestError("Education not found", 404);

    return educationModel.delete(profileId, educationId);
  },
};
