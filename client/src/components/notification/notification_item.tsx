import { useEffect, useRef, useState } from "react";

interface NotificationItemProps {
  isRead: boolean;
  senderName: string;
  message: string;
}

const NotificationItem = ({
  isRead,
  senderName,
  message,
}: NotificationItemProps) => {
  const initials = senderName
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div
      data-read={isRead}
      className="w-full hover:bg-muted p-2 rounded-lg data-[read=true]:opacity-50 cursor-default group"
    >
      <div className="flex items-start gap-2">
        <div className="min-w-fit w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
          <h1 className="text-primary font-semibold text-xs">{initials}</h1>
        </div>
        <div>
          <h1 className="text-xs font-semibold text-muted-foreground">
            {senderName}
          </h1>
          <p className="text-xs text-foreground font-medium group-data-[read=true]:font-normal">
            {message}
          </p>
        </div>
      </div>
    </div>
  );
};

export default NotificationItem;
