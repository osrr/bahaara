import express from "express";
import { profilesServices } from "./profiles_services.ts";
import { asyncHandler } from "@/shared/utils/async_handler.ts";
import type { Req, Res } from "@/shared/types/express.js";

export const profilesController = {
  getPaginated: asyncHandler(async (req: Req, res: Res) => {
    const { page, positions, citizenships, certificates, vesselTypes } =
      req.query;

    console.log("Paginated Seafarers", {
      positions,
      citizenships,
      certificates,
      vesselTypes,
    });

    const response = await profilesServices.getPaginated({
      page: Number(page) || 1,
      positions,
      citizenships,
      certificates,
      vesselTypes,
    });

    return res.status(200).json(response);
  }),
};

// export const getAllProfilesController = async (
//   req: express.Request,
//   res: express.Response,
// ) => {
//   try {
//     const profiles = await getAllProfilesServices();
//     return res.status(200).json(profiles);
//   } catch (err) {
//     respondWithError(res, err);
//   }
// };
