import express from "express";
import { documentsServices } from "./documents_services.ts";
import { RequestError } from "@/shared/utils/error_handler.ts";
import { asyncHandler } from "@/shared/utils/async_handler.ts";
import type { Req, Res } from "@/shared/types/express.js";

export const documentsController = {
  getAllByProfileId: asyncHandler(async (req: Req, res: Res) => {
    const { profileId } = req.params;
    const user = req.user;

    if (profileId === "")
      throw new RequestError("profileId cannot be empty", 400);

    const docs = await documentsServices.getAllByProfileId(
      profileId as string,
      user,
    );

    return res.status(200).json(docs);
  }),

  create: asyncHandler(async (req: Req, res: Res) => {
    const { profileId } = req.params;
    const data = req.body;

    if (profileId === "")
      throw new RequestError("profileId cannot be empty", 400);

    const document = await documentsServices.create(profileId as string, data);
    return res.status(201).json(document);
  }),

  delete: asyncHandler(async (req: Req, res: Res) => {
    const { profileId, docId } = req.params;

    if (profileId === "" || docId === "")
      throw new RequestError("profileId or docId cannot be empty", 400);

    await documentsServices.delete(profileId as string, docId as string);
    return res.status(200).json({ message: "deleted document" });
  }),
};
