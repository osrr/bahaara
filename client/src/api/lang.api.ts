import axios from "axios";
import type { ProfileLanguage } from "../types";

export const getLangs = async () => {
  const res = await axios.get("/lang");

  return res.data;
};

export const getProfileLangs = async (profileId: string) => {
  const res = await axios.get(`/profile/${profileId}/langs`);

  return res.data;
};

export const addProfileLang = async (
  profileId: string,
  lang: ProfileLanguage,
) => {
  return axios.post(`/profile/${profileId}/langs`, {
    languageId: lang.languageId,
    level: lang.level,
  });
};

export const removeProfileLang = async (
  profileId: string,
  languageId: string,
) => {
  return axios.delete(`/profile/${profileId}/langs/${languageId}`);
};
