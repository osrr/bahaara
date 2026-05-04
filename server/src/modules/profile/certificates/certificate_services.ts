import type { Certificate } from "@prisma/client";
import { certificatesModel } from "./certificate_model.ts";
import { RequestError } from "../../../shared/utils/error_handler.ts";
import { profileModel } from "../profile_model.ts";

export const certificatesServices = {
  getAllByProfileId: async (
    profileId: string,
    user: Express.Request["user"],
  ) => {
    const profile = await profileModel.findById(profileId);

    if (!profile) throw new RequestError("Profile not found", 404);

    const isOwner = profile.userId === user?.userId;

    console.log("isOwner:", {
      profileUserId: profile.userId,
      userId: user?.userId,
    });

    const { data, total } = await certificatesModel.findAllByProfileId(
      profileId,
      {},
    );

    return {
      data: isOwner
        ? data
        : data.map(({ certificateNumber, documentUrl, ...rest }) => rest),
      meta: {
        isOwner,
        total,
      },
    };
  },

  getById: async (certificateId: string) => {
    const cert = await certificatesModel.findById(certificateId);

    if (!cert) throw new RequestError("Certificate not found", 404);

    return cert;
  },

  create: async (profileId: string, data: Certificate) => {
    const profile = await profileModel.findById(profileId);

    if (!profile) throw new RequestError("Profile not found", 404);

    const certificate = await certificatesModel.create(profileId, data);

    return certificate;
  },

  delete: async (certificateId: string) => {
    const certificate = await certificatesModel.findById(certificateId);

    if (!certificate) {
      throw new RequestError("certificate not found", 404);
    }

    return certificatesModel.delete(certificateId);
  },
};

// export const getCertificatesServices = async () => {
//   return getCertificatesModel();
// };
