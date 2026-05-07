import { fetchCompanies, fetchCompanyContext } from "@/api/companies.api";
import { queryClient } from "@/query_client";
import { redirect } from "react-router";

export const companiesLoader = async () => {
  return await queryClient.ensureQueryData({
    queryKey: ["companies"],
    queryFn: () => fetchCompanies(1, {}),
  });
};

export const companyContextLoader = async (companyId: string) => {
  return await queryClient.ensureQueryData({
    queryKey: ["company.context", companyId],
    queryFn: () => fetchCompanyContext(companyId),
  });
};

export const editCompanyLoader = async (companyId: string) => {
  const context = await companyContextLoader(companyId);

  if (!context.isOwner) {
    throw redirect(`/companies/${companyId}`);
  }

  return context;
};
