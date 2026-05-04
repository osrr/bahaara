import { useEffect } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { io } from "socket.io-client";
import { api } from "@/lib/api";
import config from "@/config/config";
import toast from "react-hot-toast";
import type { NotificationResponse } from "@/api";
import { useMutate } from "./use_query";

export const useNotifications = (userId: string | undefined) => {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ["notifications"],
    queryFn: () => api.get<NotificationResponse>("/notifications"),
    enabled: !!userId,
  });

  useEffect(() => {
    if (!userId) return;

    const socket = io(config.api_url, {
      query: { userId },
    });

    socket.on("NEW_NOTIFICATION", (newNotif) => {
      queryClient.setQueryData(["notifications"], (old: any) => [
        newNotif,
        ...old,
      ]);

      toast.custom(`New notification`);
    });

    return () => {
      socket.disconnect();
    };
  }, [userId, queryClient]);

  return query;
};

export const useMarkNotifications = () =>
  useMutate("put", "/notifications", [["notifications"]]);
