import express from "express";
import { RequestError } from "../../shared/utils/error_handler.ts";
import { companiesServices } from "./companies_services.ts";
import { asyncHandler } from "@/shared/utils/async_handler.ts";
import type { Req, Res } from "@/shared/types/express.js";

export const companiesController = {
  getAllCompanies: asyncHandler(async (req: Req, res: Res) => {
    const { page } = req.query;

    const response = await companiesServices.getPaginatedCompanies({
      page: Number(page) || 1,
    });

    return res.status(200).json(response);
  }),

  getCompanyById: asyncHandler(async (req: Req, res: Res) => {
    const { id } = req.params;

    if (id === "") throw new RequestError("company id cannot be empty", 400);

    const company = await companiesServices.getById(id as string);
    return res.status(200).json(company);
  }),

  getCompanyByUserId: asyncHandler(async (req: Req, res: Res) => {
    const { userId } = req.params;

    if (userId === "") throw new RequestError("userId cannot be empty", 400);

    const company = await companiesServices.getByUserId(userId as string);
    return res.status(200).json(company);
  }),

  getCompanyContext: asyncHandler(async (req: Req, res: Res) => {
    const { companyId } = req.params;
    const user = req.user!;

    if (companyId === "")
      throw new RequestError("company_context: companyId cannot be empty", 400);

    const company = await companiesServices.getCompanyContext(
      companyId as string,
      user,
    );
    return res.status(200).json(company);
  }),

  create: asyncHandler(async (req: Req, res: Res) => {
    const data = req.body;

    if (data.name === "" || data.userId === "") {
      throw new RequestError("userId or company name cannot be empty", 400);
    }

    const company = await companiesServices.create(data);
    return res.status(201).json(company);
  }),

  update: asyncHandler(async (req: Req, res: Res) => {
    const { id } = req.params;
    if (id === "") throw new RequestError("Company id cannot be empty", 400);

    const data = req.body;

    const updatedCompany = await companiesServices.update(id as string, data);
    return res.status(200).json(updatedCompany);
  }),

  delete: asyncHandler(async (req: Req, res: Res) => {
    const { id } = req.params;

    if (id === "") throw new RequestError("company id cannot be empty", 400);

    await companiesServices.delete(id as string);
    return res.status(203).json({ message: "deleted company!" });
  }),
};
