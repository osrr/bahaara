import prisma from "@/shared/lib/db.ts";
import type { Prisma, Ship } from "@prisma/client";

export const shipModel = {
  findMany: async ({
    where,
    skip,
    take,
  }: {
    where?: Prisma.ShipWhereInput;
    skip?: number;
    take?: number;
  }) => {
    const [data, total] = await Promise.all([
      prisma.ship.findMany({
        ...(where && { where }),
        ...(skip !== undefined && { skip }),
        ...(take !== undefined && { take }),
      }),
      prisma.ship.count({
        ...(where && { where }),
      }),
    ]);

    return { data, total };
  },

  findUnique: async ({
    where,
    include,
  }: {
    where: Prisma.ShipWhereUniqueInput;
    include?: Prisma.ShipInclude;
  }) => {
    return prisma.ship.findUnique({
      where,
      ...(include && { include }),
    });
  },

  findFirst: async ({ where }: { where: Prisma.ShipWhereInput }) => {
    return prisma.ship.findFirst({
      where,
    });
  },

  create: async (data: Ship) => {
    return prisma.ship.create({
      data: {
        ...data,
      },
    });
  },

  update: async (id: string, data: Ship) => {
    return prisma.ship.update({
      where: { id },
      data: {
        ...data,
      },
    });
  },

  delete: async (id: string) => {
    return prisma.ship.delete({
      where: { id },
    });
  },
};

// export const getAllShipsModel = async () => {
//   return prisma.ship.findMany({});
// };

// export const getShipByNameModel = async (name: string) => {
//   return prisma.ship.findFirst({
//     where: {
//       name,
//     },
//   });
// };

// export const searchShipModel = async (params: {
//   imo?: string;
//   name?: string;
// }) => {
//   return prisma.ship.findFirst({
//     where: {
//       OR: [
//         params.imo ? { imo: params.imo } : {},
//         params.name
//           ? {
//               name: {
//                 contains: params.name.trim(),
//                 mode: "insensitive",
//               },
//             }
//           : {},
//       ],
//     },
//   });
// };
