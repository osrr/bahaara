import type { Prisma, Ship } from "@prisma/client";
import { shipModel } from "./ships_model.ts";
import { RequestError } from "@/shared/utils/error_handler.ts";
import { recordExists } from "@/shared/utils/supabase.utils.ts";
import { logger } from "@/shared/utils/logger.ts";

export const shipServices = {
  getAll: async ({ page, ownerId }: { page: number; ownerId?: string }) => {
    const limit = 10;
    const skip = (page - 1) * limit;

    const where: Prisma.ShipWhereInput = {};

    if (ownerId) {
      where.ownerId = ownerId;
    }

    logger.info("ships where filter:", where);

    const { data, total } = await shipModel.findMany({
      where,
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

  getById: async (id: string) => {
    const ship = await shipModel.findUnique({
      where: { id },
      include: { company: true },
    });

    if (!ship) throw new RequestError("Ship not found", 404);

    console.log(ship);

    return ship;
  },

  searchByNameOrIMO: async (params: { imo?: string; name?: string }) => {
    const ship = await shipModel.findFirst({ where: { ...params } });

    if (!ship) throw new RequestError("Ship not found", 404);

    return ship;
  },

  create: async (data: Ship) => {
    // const existingShip = await shipModel.findFirst({
    //   where: { name: data.name },
    // });

    // if (existingShip) throw new RequestError("Ship already recordExists", 409);

    const ship = await shipModel.create(data);

    return ship;
  },

  update: async (id: string, data: Ship) => {
    const existingShip = await shipModel.findUnique({ where: { id } });

    if (!existingShip) throw new RequestError("Ship does not exist", 404);

    const updatedShip = await shipModel.update(id, data);

    return updatedShip;
  },

  delete: async (id: string) => {
    const existingShip = await shipModel.findUnique({ where: { id } });

    if (!existingShip) throw new RequestError("Ship does not exist", 404);

    return shipModel.delete(id);
  },
};

// export const getAllShipsServices = async () => {
//   const ships = await getAllShipsModel();

//   return ships;
// };

// export const searchShipServices = async (params: {
//   imo?: string;
//   name?: string;
// }) => {
//   const ship = await searchShipModel(params);

//   console.log(
//     "Search params: Ship imo: ",
//     params.imo,
//     "Ship name: ",
//     params.name,
//   );
// };
