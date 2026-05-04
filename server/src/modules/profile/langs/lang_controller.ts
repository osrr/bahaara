import express from "express";
import type { Language, ProfileLanguage } from "@prisma/client";
import {
  RequestError,
  respondWithError,
} from "../../../shared/utils/error_handler.ts";
import { langsServices, profileLangsServices } from "./lang_services.ts";
import { asyncHandler } from "@/shared/utils/async_handler.ts";
import type { Req, Res } from "@/shared/types/express.js";
import { langsModel } from "./lang_model.ts";

export const langsController = {
  getAll: asyncHandler(async (req: Req, res: Res) => {
    const data = await langsModel.findMany({});

    return res.status(200).json(data);
  }),

  getById: asyncHandler(async (req: Req, res: Res) => {
    const id = req.params.id as string;

    if (id === "") {
      throw new RequestError("Controller: Id cannot be empty", 400);
    }

    const language = await langsServices.getById(id);

    return res.status(200).json(language);
  }),

  create: asyncHandler(async (req: Req, res: Res) => {
    const data = req.body as Language;

    if (data.name === "") {
      throw new RequestError("Controller: language name cannot be empty", 400);
    }

    const language = await langsServices.create(data);

    return res.status(201).json(language);
  }),

  update: asyncHandler(async (req: Req, res: Res) => {
    const data = req.body as Language;
    const id = req.params.id as string;

    if (id === "") {
      throw new RequestError("Controller: id cannot be empty", 400);
    }

    if (data.name === "") {
      throw new RequestError("Controller: language name cannot be empty", 400);
    }

    const updated = await langsServices.update(id, data);

    return res.status(200).json(updated);
  }),

  delete: asyncHandler(async (req: Req, res: Res) => {
    const id = req.params.id as string;

    if (id === "") {
      throw new RequestError("Controller: id cannot be empty", 400);
    }

    const deleted = await langsServices.delete(id);

    return res.status(200).json(deleted);
  }),
};

export const profileLangsController = {
  getAllByProfileId: asyncHandler(async (req: Req, res: Res) => {
    const { profileId } = req.params;

    if (profileId === "") {
      throw new RequestError(
        "Profile_Controller: profile id cannot be empty",
        400,
      );
    }

    const languages = await profileLangsServices.getAllByProfileId(
      profileId as string,
    );

    return res.status(200).json(languages);
  }),

  create: asyncHandler(async (req: Req, res: Res) => {
    const profileId = req.params.profileId;
    const { languageId, level } = req.body;

    if (profileId === "") {
      throw new RequestError(
        "Profile_Controller: profile id cannot be empty",
        400,
      );
    }

    if (languageId === "" || level === "") {
      throw new RequestError(
        "Profile_Controller: language data one or more fields are empty",
        400,
      );
    }

    const language = await profileLangsServices.create(
      profileId as string,
      { languageId, level } as ProfileLanguage,
    );

    return res.status(201).json(language);
  }),

  delete: asyncHandler(async (req: Req, res: Res) => {
    const profileId = req.params.profileId;
    const languageId = req.params.languageId;

    if (profileId === "" || languageId === "") {
      throw new RequestError(
        "Profile_Services: profile id or language id is empty",
        400,
      );
    }

    await profileLangsServices.delete(
      profileId as string,
      languageId as string,
    );
    return res.status(200).json({ message: "profile language deleted" });
  }),
};
