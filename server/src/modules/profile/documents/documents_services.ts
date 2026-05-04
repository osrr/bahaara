import type { MaritimeDocument } from "@prisma/client";
import { documentsModel } from "./documents_model.ts";
import { RequestError } from "../../../shared/utils/error_handler.ts";
import { recordExists } from "../../../shared/utils/supabase.utils.ts";
import { profileModel } from "../profile_model.ts";

export const documentsServices = {
  getAllByProfileId: async (
    profileId: string,
    user: Express.Request["user"],
  ) => {
    const profile = await profileModel.findById(profileId);

    if (!profile) throw new RequestError("Profile does not exist", 404);

    const isOwner = profile.userId === user?.userId;

    const { data, total } = await documentsModel.findAllByProfileId(profileId);

    const response = {
      data: !isOwner
        ? data
        : data.map(({ documentNumber, documentUrl, ...rest }) => rest),
      meta: {
        isOwner,
        total,
      },
    };

    return response;
  },

  create: async (profileId: string, data: MaritimeDocument) => {
    const profile = await recordExists("Profile", { id: profileId });

    if (!profile) throw new RequestError("Profile does not exist", 404);

    const docExists = await recordExists("MaritimeDocument", {
      documentNumber: data.documentNumber,
      type: data.type,
    });

    if (docExists)
      throw new RequestError("This document already recordExists", 409);

    const doc = await documentsModel.create(profileId, data);

    return doc;
  },

  delete: async (profileId: string, docId: string) => {
    const profile = await recordExists("Profile", { id: profileId });

    if (!profile) throw new RequestError("Profile does not exist", 404);

    const docExists = await recordExists("MaritimeDocument", {
      id: docId,
    });

    if (!docExists) throw new RequestError("This document does not exist", 404);

    return documentsModel.delete(profileId, docId);
  },
};
