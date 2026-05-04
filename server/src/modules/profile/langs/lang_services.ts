import type { Language, ProfileLanguage } from "@prisma/client";
import { RequestError } from "../../../shared/utils/error_handler.ts";
import { langsModel, profileLangsModel } from "./lang_model.ts";
import { profileModel } from "../profile_model.ts";

export const langsServices = {
  getById: async (id: string) => {
    const language = await langsModel.fetchById(id);

    if (!language) throw new RequestError("Language not found", 404);

    return language;
  },

  create: async (data: Language) => {
    const exists = await langsModel.fetchByName(data.name);

    if (exists) throw new RequestError("Language already exists", 409);

    const lang = await langsModel.create(data);

    return lang;
  },

  update: async (id: string, data: Language) => {
    const language = await langsModel.fetchById(id);

    if (!language)
      throw new RequestError(`language with id: ${id}, not found`, 404);

    const updatedLanguage = await langsModel.update(id, data);

    return updatedLanguage;
  },

  delete: async (id: string) => {
    const lang = await langsModel.fetchById(id);

    if (!lang) throw new RequestError("Lang doesn't exist", 404);

    return langsModel.delete(id);
  },
};

export const profileLangsServices = {
  getAllByProfileId: async (profileId: string) => {
    const profile = await profileModel.findById(profileId);

    if (!profile) throw new RequestError("Profile not found", 404);

    const langs = await profileLangsModel.fetchAllByProfileId(profileId);

    return langs;
  },

  create: async (profileId: string, data: ProfileLanguage) => {
    // maybe remove this check because there's no way.
    // this is ever gonna be empty
    const profile = await profileModel.findById(profileId);

    if (!profile) throw new RequestError("Profile not found", 404);

    const langExists = await langsModel.fetchById(data.languageId);

    let newLanguage: Language | undefined = undefined;
    if (!langExists) {
      newLanguage = await langsModel.create({
        name: data.languageId,
      } as Language);
    }

    const language = await profileLangsModel.create(profileId, {
      level: data.level,
      languageId: !langExists && newLanguage ? newLanguage.id : data.languageId,
    } as ProfileLanguage);

    return language;
  },

  delete: async (profileId: string, languageId: string) => {
    const lang = await profileLangsModel.fetchById(profileId, languageId);

    if (!lang) throw new RequestError("Profile Language not found", 404);

    return profileLangsModel.delete(profileId, languageId);
  },
};

// export const getLangsServices = async () => {
//   const langs = await getLanguagesModel();
//   return langs;
// };
