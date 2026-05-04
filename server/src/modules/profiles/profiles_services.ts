import type { Prisma } from "@prisma/client";
import { profilesModel } from "./profiles_model.ts";

export const profilesServices = {
  getPaginated: async ({
    page,
    positions,
    citizenships,
    certificates,
    vesselTypes,
  }: {
    page: number;
    positions: string;
    citizenships: string;
    certificates: string;
    vesselTypes: string;
  }) => {
    const limit = 10;
    const skip = (page - 1) * limit;

    const where: Prisma.ProfileWhereInput = {};

    // if (positions) {
    //   const parsed = positions.split("/");

    //   where.applications = {
    //     in: parsed,
    //   };
    // }

    if (positions && positions.length > 0) {
      const parsed = positions.split("/");

      where.AND = [
        ...((where.AND as any[]) || []),
        ...parsed.map((p) => ({
          applications: {
            some: {
              job: {
                position: p,
              },
            },
          },
        })),
      ];
    }

    if (citizenships && citizenships.length > 0) {
      const parsed = citizenships.split("/");

      where.nationality = {
        in: parsed,
      };
    }

    if (certificates && certificates.length > 0) {
      const parsed = certificates.split("/");

      where.AND = [
        ...((where.AND as any[]) || []),
        ...parsed.map((certName) => ({
          certificates: {
            some: {
              name: certName,
            },
          },
        })),
      ];
    }

    const { data, total } = await profilesModel.fetchMany({
      where,
      include: { user: { select: { email: true } } },
      take: limit,
      skip,
    });

    return {
      data,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  },
};

// export const getAllProfilesServices = async () => {
//   const profiles = await getAllProfilesModel();

//   return profiles;
// };
