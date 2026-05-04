import { api } from "@/lib/api";
import type { CompanyProfile } from "@/types";
import type { CompanyContext, PaginatedResponse } from ".";

export const fetchCompanies = async (page: number, filters: any) =>
  api.get<PaginatedResponse<CompanyProfile>>("/companies", {
    page,
    ...filters,
  });

export const fetchCompanyContext = async (companyId: string) =>
  api.get<CompanyContext>(`/companies/${companyId}/context`);
