import prisma from "@/shared/lib/db.ts";
import type { CompanyProfile, Prisma } from "@prisma/client";

export const companiesModel = {
  findMany: async ({
    where,
    include,
    skip,
    take,
  }: {
    where?: Prisma.CompanyProfileWhereInput;
    include?: Prisma.CompanyProfileInclude;
    skip?: number;
    take?: number;
  }) => {
    const [data, total] = await Promise.all([
      prisma.companyProfile.findMany({
        ...(where && { where }),
        ...(skip !== undefined && { skip }),
        ...(take !== undefined && { take }),
        include: include || { jobs: { include: { ship: true } } },
        orderBy: { createdAt: "desc" },
      }),
      prisma.companyProfile.count({
        ...(where && { where }),
      }),
    ]);

    return { data, total };
  },

  findById: async (id: string) => {
    return prisma.companyProfile.findUnique({
      where: { id },
      include: { jobs: { include: { ship: true } } },
    });
  },

  findByUserId: async (userId: string) => {
    return prisma.companyProfile.findUnique({
      where: { userId },
      include: { jobs: { include: { ship: true } } },
    });
  },

  create: async (data: CompanyProfile) => {
    return prisma.companyProfile.create({
      data: {
        ...data,
      },
    });
  },
  update: async (id: string, data: CompanyProfile) => {
    return prisma.companyProfile.update({
      where: {
        id,
      },
      data: {
        ...data,
      },
    });
  },
  delete: async (id: string) => {
    return prisma.companyProfile.delete({
      where: { id },
    });
  },
};

// export const getAllCompanyProfilesModel = async () => {
//   return prisma.companyProfile.findMany({
//     include: {
//       jobs: {
//         include: {
//           ship: true,
//         },
//       },
//     },
//   });
// };

// export const getCompanyProfileByIdModel = async <
//   T extends Omit<Prisma.CompanyProfileFindUniqueArgs, "where">,
// >(
//   id: string,
//   options?: Prisma.SelectSubset<
//     T,
//     Omit<Prisma.CompanyProfileFindUniqueArgs, "where">
//   >,
// ) => {
//   return prisma.companyProfile.findUnique({
//     where: { id },
//     ...(options as object),
//   }) as Promise<Prisma.CompanyProfileGetPayload<T> | null>;
// };

// export const getCompanyProfileByUserIdModel = async (userId: string) => {
//   return prisma.companyProfile.findUnique({
//     where: {
//       userId,
//     },
//     include: {
//       jobs: {
//         include: {
//           ship: true,
//         },
//       },
//     },
//   });
// };

// export const createCompanyProfileModel = async (data: CompanyProfile) => {
//   return prisma.companyProfile.create({
//     data,
//   });
// };

// export const updateCompanyProfileModel = async (
//   id: string,
//   data: CompanyProfile,
// ) => {
//   return prisma.companyProfile.update({
//     where: {
//       id,
//     },
//     data: {
//       ...data,
//     },
//   });
// };

// export const deleteCompanyModel = async (id: string) => {
//   return prisma.companyProfile.delete({
//     where: {
//       id,
//     },
//   });
// };
