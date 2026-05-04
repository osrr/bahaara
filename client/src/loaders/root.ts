import { fetchMe } from "@/api/auth.api";
import { queryClient } from "@/query_client";

export const rootLoader = async () => {
  try {
    return await queryClient.ensureQueryData({
      queryKey: ["me"],
      queryFn: fetchMe,
      staleTime: Infinity,
    });
  } catch (err) {
    return null;
  }
};
