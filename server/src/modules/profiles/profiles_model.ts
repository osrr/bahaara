import prisma from "@/shared/lib/db.ts";
import type { Prisma } from "@prisma/client";

export const profilesModel = {
  fetchMany: async ({
    where,
    include,
    select,
    skip,
    take,
  }: {
    where?: Prisma.ProfileWhereInput;
    include?: Prisma.ProfileInclude;
    select?: Prisma.ProfileSelect;
    skip?: number;
    take?: number;
  }) => {
    const [data, total] = await Promise.all([
      prisma.profile.findMany({
        ...(where && { where }),
        ...(include && { include }),
        ...(select && { select }),
        ...(skip !== undefined && { skip }),
        ...(take !== undefined && { take }),
        orderBy: { createdAt: "desc" },
      }),
      prisma.profile.count({
        ...(where && { where }),
      }),
    ]);

    return { data, total };
  },
};

// export const getAllProfilesModel = async () => {
//   return prisma.profile.findMany({
//     include: {
//       user: {
//         select: {
//           email: true,
//         },
//       },
//     },
//   });
// };
