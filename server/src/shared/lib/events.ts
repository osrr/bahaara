import type { NotificationEnum } from "@prisma/client";
import { EventEmitter } from "events";
export const bus = new EventEmitter();

export const busNotificationEmit = (
  type: NotificationEnum,
  senderId: string | undefined,
  recipientId: string,
) => {
  if (!senderId) return;

  bus.emit(type, {
    senderId,
    recipientId,
    type,
  });
};
