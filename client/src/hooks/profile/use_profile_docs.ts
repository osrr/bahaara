import type { ProfileDocument } from "@/types";
import { useFetch, useMutate } from "../use_query";
import type { ProfileDocumentsResponse } from "@/api";

export const useProfileDocs = (profileId: string) =>
  useFetch<ProfileDocumentsResponse>(
    ["profile.docs", profileId],
    `/profile/${profileId}/docs`,
    undefined,
    {
      enabled: !!profileId,
    },
  );

export const useCreateProfileDoc = (profileId: string) =>
  useMutate("post", `/profile/${profileId}/docs`, [
    ["profile.docs"],
    ["profile.docs", "profile", profileId],
  ]);

export const useDeleteProfileDoc = (id: string, profileId: string) =>
  useMutate("delete", `/profile/${profileId}/docs/${id}`, [
    ["profile.docs", profileId],
    ["profile.docs", "profile", profileId],
  ]);
