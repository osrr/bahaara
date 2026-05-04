import prisma from "@/shared/lib/db.ts";
import type { Certificate, Prisma } from "@prisma/client";

export const certificatesModel = {
  findAllByProfileId: async (
    profileId: string,
    {
      where,
      include,
      select,
    }: {
      where?: Prisma.CertificateWhereInput;
      include?: Prisma.CertificateInclude;
      select?: Prisma.CertificateSelect;
    },
  ) => {
    const [data, total] = await Promise.all([
      prisma.certificate.findMany({
        where: where || { profileId },
        ...(include && { include }),
        ...(select && { select }),
      }),
      prisma.certificate.count({
        where: { profileId },
      }),
    ]);

    return { data, total };
  },

  findById: async (certificateId: string) => {
    return prisma.certificate.findUnique({
      where: { id: certificateId },
    });
  },

  create: async (profileId: string, data: Certificate) => {
    return prisma.certificate.create({
      data: { ...data, profileId },
    });
  },

  delete: async (certificateId: string) => {
    return prisma.certificate.delete({
      where: { id: certificateId },
    });
  },
};

// export const getCertificatesModel = async () => {
//   return prisma.certificate.findMany({});
// };

//TODO: add update certificate function
