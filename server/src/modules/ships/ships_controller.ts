import express from "express";
import type { Ship } from "@prisma/client";
import { shipServices } from "./ships_services.ts";
import { RequestError } from "@/shared/utils/error_handler.ts";
import { asyncHandler } from "@/shared/utils/async_handler.ts";
import type { Req, Res } from "@/shared/types/express.js";

export const shipController = {
  getAll: asyncHandler(async (req: Req, res: Res) => {
    const { page } = req.query;
    const ships = await shipServices.getAll({
      page: Number(page) || 1,
    });
    return res.status(200).json(ships);
  }),

  getById: asyncHandler(async (req: Req, res: Res) => {
    const { id } = req.params;

    if (id === "") throw new RequestError("ship Id cannot be empty", 400);

    const ship = await shipServices.getById(id as string);
    return res.status(200).json(ship);
  }),

  searchByNameOrIMO: asyncHandler(async (req: Req, res: Res) => {
    const { imo, name } = req.query;

    if (!imo && !name)
      throw new RequestError("provide at least imo or name", 400);

    const ship = await shipServices.searchByNameOrIMO({ imo, name } as {
      imo?: string;
      name?: string;
    });
    return res.status(200).json(ship);
  }),

  create: asyncHandler(async (req: Req, res: Res) => {
    const data = req.body as Ship;

    if (data.name === "")
      throw new RequestError("Ship name cannot be empty", 400);

    const ship = await shipServices.create(data);
    return res.status(201).json(ship);
  }),

  update: asyncHandler(async (req: Req, res: Res) => {
    const { id } = req.params;
    const data = req.body as Ship;

    if (id === "") throw new RequestError("ship Id cannot be empty", 400);

    const updatedShip = await shipServices.update(id as string, data);
    return res.status(200).json(updatedShip);
  }),

  delete: asyncHandler(async (req: Req, res: Res) => {
    const { id } = req.params;

    if (id === "") throw new RequestError("ship Id cannot be empty", 400);

    await shipServices.delete(id as string);
    return res.status(204).json({ message: "Deleted ship" });
  }),
};
