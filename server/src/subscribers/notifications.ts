import { bus } from "@/shared/lib/events.ts";
import { notificationServices } from "@/modules/notifications/notification_services.ts";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/client";

bus.on("PROFILE_VIEW", async (payload) => {
  if (payload.senderId === payload.recipientId) return;

  try {
    await notificationServices.createAndNotify({
      ...payload,
      message: "Viewed your profile",
    });
  } catch (err) {
    if (err instanceof PrismaClientKnownRequestError && err.code === "P2002") {
      return;
    }

    console.log("Notification Subscriber Error:", err);
  }
});

bus.on("APPLICATION_NEW", async (payload) => {
  if (payload.senderId === payload.recipientId) return;

  try {
    await notificationServices.createAndNotify({
      ...payload,
      message: "Applied to your job",
    });
  } catch (err) {
    if (err instanceof PrismaClientKnownRequestError && err.code === "P2002") {
      return;
    }

    console.log("Notification Subscriber Error:", err);
  }
});

bus.on("APPLICATION_VIEW", async (payload) => {
  if (payload.senderId === payload.recipientId) return;

  try {
    await notificationServices.createAndNotify({
      ...payload,
      message: "Viewed your application",
    });
  } catch (err) {
    if (err instanceof PrismaClientKnownRequestError && err.code === "P2002") {
      return;
    }

    console.log("Notification Subscriber Error:", err);
  }
});

bus.on("APPLICATION_STATUS", async (payload) => {
  if (payload.senderId === payload.recipientId) return;

  try {
    await notificationServices.createAndNotify({
      ...payload,
      message: "Application updated",
    });
  } catch (err) {
    if (err instanceof PrismaClientKnownRequestError && err.code === "P2002") {
      return;
    }

    console.log("Notification Subscriber Error:", err);
  }
});
