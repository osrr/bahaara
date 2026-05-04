import prisma from "../lib/db.ts";

export const recordExists = async (
  model: any,
  where: object,
): Promise<boolean> => {
  const count = await (prisma[model] as any).count({ where });
  return count > 0;
};
