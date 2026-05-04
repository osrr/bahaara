import type { CompanyProfile } from "@prisma/client";

export type CompanyProfileDTO = Omit<CompanyProfile, "userId">;

export const transformCompany = (
  company: CompanyProfile,
): CompanyProfileDTO => {
  const { userId, ...rest } = company;

  return rest as CompanyProfileDTO;
};
