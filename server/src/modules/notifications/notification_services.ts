import prisma from "@/shared/lib/db.ts";
import { emitNotification } from "@/shared/lib/socket.ts";
import type { NotificationEnum } from "@prisma/client";

export const notificationServices = {
  getForUser: async (userId: string) => {
    const [data, total, totalUnread] = await Promise.all([
      prisma.notification.findMany({
        where: { recipientId: userId },
        include: {
          sender: {
            select: {
              profile: {
                select: { firstName: true, lastName: true, imageUrl: true },
              },
              company: {
                select: { name: true, logoUrl: true },
              },
            },
          },
        },
        orderBy: { createdAt: "desc" },
        take: 20,
      }),
      prisma.notification.count({
        where: { recipientId: userId },
        take: 20,
      }),
      prisma.notification.count({
        where: { recipientId: userId, readAt: null },
      }),
    ]);

    return {
      data: data,
      meta: {
        total,
        totalUnread,
      },
    };
  },

  createAndNotify: async (payload: {
    senderId: string;
    recipientId: string;
    message: string;
    type: NotificationEnum;
  }) => {
    const notification = await prisma.notification.create({
      data: payload,
      include: {
        sender: {
          select: {
            profile: {
              select: { firstName: true, lastName: true, imageUrl: true },
            },
            company: {
              select: { name: true, logoUrl: true },
            },
          },
        },
      },
    });

    emitNotification(payload.recipientId, notification);
    return notification;
  },

  markReadMany: async (userId: string) => {
    return await prisma.notification.updateMany({
      where: { recipientId: userId },
      data: {
        readAt: new Date(),
      },
    });
  },
};
