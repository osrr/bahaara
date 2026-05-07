import type { Profile } from "@prisma/client";
import { profileModel } from "./profile_model.ts";
import { RequestError } from "@/shared/utils/error_handler.ts";
import { updateUser } from "../auth/auth_model.ts";
import { notificationServices } from "../notifications/notification_services.ts";
import { storageServices } from "../storage/storage_services.ts";
import { busNotificationEmit } from "@/shared/lib/events.ts";

export const profileServices = {
  getById: async (profileId: string) => {
    const profile = await profileModel.findById(profileId, {
      user: { select: { email: true } },
    });

    if (!profile) throw new RequestError("Profile not found", 404);

    return profile;
  },

  getByUserId: async (userId: string) => {
    const profile = await profileModel.findByUserId(userId);

    if (!profile) throw new RequestError("Profile not found", 404);

    return profile;
  },

  getProfileContext: async (
    profileId: string,
    user: Express.Request["user"],
  ) => {
    const profile = await profileModel.findById(profileId);

    if (!profile) throw new RequestError("Profile not found", 404);

    const isOwner = user?.userId === profile.userId;
    // ignore userId
    const { userId, ...rest } = profile;

    // (async () => {
    //   try {
    //     if (!isOwner && user) {
    //       await notificationServices.createAndNotify({
    //         senderId: user?.userId,
    //         recipientId: profile.userId,
    //         message: "viewed your profile.",
    //       });
    //     }
    //   } catch (err) {
    //     console.log("profile context notification error:", err);
    //   }
    // })();
    busNotificationEmit("PROFILE_VIEW", user?.userId, profile.userId);

    const response = {
      profile: rest,
      isOwner: isOwner,
    };

    return response;
  },

  create: async (data: Profile, userId: string) => {
    const existingProfile = await profileModel.findByUserId(userId);

    if (existingProfile) throw new RequestError("Profile already exists", 409);

    const newProfile = await profileModel.create({ ...data, userId });

    await updateUser(userId, {
      hasProfile: true,
    });

    return newProfile;
  },

  update: async (id: string, user: Express.Request["user"], data: Profile) => {
    const profile = await profileModel.findById(id);

    if (!profile) throw new RequestError("Profile not found", 404);

    if (profile.userId !== user?.userId)
      throw new RequestError("Insufficient Permissions", 403);

    if (profile.imageUrl && data.imageUrl) {
      await storageServices.delete("avatars", profile.imageUrl);
    }

    const updatedProfile = await profileModel.update(id, data);

    return updatedProfile;
  },
};
