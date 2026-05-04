import type { Profile } from "@/types";
import { useFetch, useMutate } from "./use_query";
import type { PaginatedResponse, ProfileContext } from "@/api";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";

export const useProfile = (profileId: string) =>
  useFetch<Profile>(
    ["profile", profileId],
    `/profile/${profileId}`,
    undefined,
    {
      enabled: !!profileId,
    },
  );

export const useProfileContext = (profileId: string) =>
  useFetch<ProfileContext>(
    ["profile.context", profileId],
    `/profile/${profileId}/context`,
    undefined,
    {
      enabled: !!profileId,
    },
  );

// export const useProfiles = (page: number, filters: any) =>
//   useFetch<PaginatedResponse<Profile>>(
//     ["profiles", page, filters],
//     "/profiles",
//   );

export const useProfiles = (page: number, filters: any) =>
  useQuery<PaginatedResponse<Profile>>({
    queryKey: ["profiles", page, filters],
    queryFn: () =>
      api.get<PaginatedResponse<Profile>>("/profiles", { page, ...filters }),
    placeholderData: (prevData) => prevData,
  });

export const useCreateProfile = () =>
  useMutate<Profile>("post", "/profile", [
    ["profiles"],
    ["profiles", "profile"],
  ]);

export const useUpdateProfile = (profileId: string) =>
  useMutate("put", `/profile/${profileId}`, [
    ["profiles", "profile", profileId],
    ["profile.context", profileId],
    ["profiles"],
  ]);
