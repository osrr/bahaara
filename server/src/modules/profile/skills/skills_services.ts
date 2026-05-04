import type { ProfileSkill, Skill, SkillLevel } from "@prisma/client";
import { skillsModel, profileSkillsModel } from "./skills_model.ts";
import { profileModel } from "../profile_model.ts";
import { RequestError } from "@/shared/utils/error_handler.ts";
import type { AddProfileSkillDTO } from "@/types.js";

export const profileSkillsServices = {
  fetchAllByProfileId: async (profileId: string) => {
    const existingProfile = await profileModel.findById(profileId);

    if (!existingProfile) throw new RequestError("Profile not found", 404);

    const skills = profileSkillsModel.fetchAllByProfileId(profileId);

    return skills;
  },

  create: async (profileId: string, data: AddProfileSkillDTO) => {
    const profile = await profileModel.findById(profileId);
    if (!profile) throw new RequestError("Profile not found", 404);

    let existingSkill = await skillsModel.fetchByName(data.skillName);
    if (!existingSkill) {
      const skill = await skillsModel.create({ name: data.skillName } as Skill);
      existingSkill = skill;
    }

    const existingProfileSkill = await profileSkillsModel.fetchById(
      profileId,
      existingSkill.id,
    );

    if (existingProfileSkill)
      throw new RequestError(
        "Profile Skill already recordExists for this profile",
        405,
      );

    // create a new profile skill
    const skill = await profileSkillsModel.create(profileId, {
      profileId,
      skillId: existingSkill.id,
      level: data.level.toUpperCase() as SkillLevel,
    } as ProfileSkill);

    return skill;
  },

  delete: async (profileId: string, skillId: string) => {
    const profile = await profileModel.findById(profileId);
    if (!profile) throw new RequestError("Profile not found", 404);

    const skill = await profileSkillsModel.fetchById(profileId, skillId);
    if (!skill) throw new RequestError("Skill not found", 404);

    return profileSkillsModel.delete(profileId, skillId);
  },
};

export const skillsServices = {
  // getSkillsServices: async () => {

  // }
  create: async (newSkill: Skill) => {
    const existingSkill = await skillsModel.fetchByName(newSkill.name);
    if (existingSkill)
      throw new RequestError("Skill already recordExists", 409);

    const skill = await skillsModel.create(newSkill);

    return skill;
  },

  delete: async (skillId: string) => {
    const existingSkill = await skillsModel.fetchById(skillId);

    if (!existingSkill) throw new RequestError("Skill not found", 404);

    return skillsModel.delete(skillId);
  },
};

// export const getSkillsServices = async () => {
//   return getSkillsModel();
// };
