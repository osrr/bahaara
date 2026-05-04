import { Bell } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "../ui/popover";
import { Button } from "../ui/button";
import NotificationItem from "./notification_item";
import { Separator } from "../ui/separator";
import { ScrollArea } from "../ui/scroll-area";
import {
  useMarkNotifications,
  useNotifications,
} from "@/hooks/use_notifications";
import { useMe } from "@/hooks/use_auth";
import { queryClient } from "@/query_client";
import { Skeleton } from "../ui/skeleton";
import type { NotificationResponse } from "@/api";
import toast from "react-hot-toast";

const NotificationMenu = () => {
  // connect io socket
  const { data: me } = useMe();
  const { data: context, isLoading } = useNotifications(me?.user.id);
  const { mutate: markRead } = useMarkNotifications();
  const notifications = context?.data;
  //   const unreadCount = context?.data.filter((n) => !n.readAt).length;
  //   const unreadCount = context?.meta.totalUnread;
  // read from io socket
  // display notifications list
  const handleClose = (open: boolean) => {
    if (!open && context?.meta?.totalUnread !== 0) {
      queryClient.setQueryData(
        ["notifications"],
        (old: NotificationResponse) => {
          // old.data.map((n) => ({ ...n, readAt: new Date() })),
          if (!old) return old;

          return {
            ...old,
            data: old.data.map((n) => ({ ...n, readAt: new Date() })),
            meta: { ...old.meta, totalUnread: 0 },
          };
        },
      );

      //   api
      markRead(
        {},
        {
          onSuccess: () => {
            toast.success("marked all notifications");
          },
        },
      );
    }
  };

  return (
    <Popover onOpenChange={handleClose}>
      <PopoverTrigger asChild>
        <Button
          variant={"ghost"}
          size={"icon"}
          className="relative w-8 h-8 rounded-lg"
        >
          <Bell className="w-4 h-4" />
          {context?.meta?.totalUnread !== 0 && (
            <div className="w-2 h-2 bg-red-500 rounded-full absolute top-1 right-1" />
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="max-w-60 p-2">
        <PopoverHeader>
          <PopoverTitle className="text-muted-foreground">
            Notifications
          </PopoverTitle>
        </PopoverHeader>
        <Separator />
        <ScrollArea className="h-fit max-h-72 w-full overflow-auto">
          {isLoading ? (
            <div className="space-y-3">
              <Skeleton className="w-full h-30" />
              <Skeleton className="w-full h-30" />
              <Skeleton className="w-full h-30" />
            </div>
          ) : notifications?.length !== 0 ? (
            notifications?.map((n) => (
              <NotificationItem
                key={n.id}
                isRead={!!n.readAt}
                senderName={
                  n.sender?.profile
                    ? `${n.sender.profile.firstName} ${n.sender.profile.lastName}`
                    : n.sender?.company?.name!
                }
                message={n.message}
              />
            ))
          ) : (
            <div className="flex items-center justify-center pb-3">
              <h1 className="text-muted-foreground font-semibold">
                No notifications
              </h1>
            </div>
          )}
        </ScrollArea>
      </PopoverContent>
    </Popover>
  );
};

export default NotificationMenu;
