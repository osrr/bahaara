import type { JobApplication, ProfileDocument } from "@/types";
import { useFetch, useMutate } from "./use_query";
import type { ProfileApplicationsContext } from "@/api";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";

export const useApplication = (id: string) =>
  useQuery({
    queryKey: ["application", id],
    queryFn: () =>
      api.get<{
        data: {
          application: JobApplication;
          profileDocuments: ProfileDocument[];
        };
        meta: { isOwner: boolean };
      }>(`/applications/${id}`),
  });

export const useProfileApplications = (profileId: string) =>
  useFetch<ProfileApplicationsContext>(
    ["profile.applications", profileId],
    `/applications/profiles/${profileId}`,
    undefined,
    {
      enabled: !!profileId,
    },
  );

export const useProfileApplicationStatus = (profileId: string, jobId: string) =>
  useFetch<boolean>(
    ["application_status", profileId, jobId],
    `/applications/profile/${profileId}/status/${jobId}`,
    undefined,
    { enabled: !!profileId || !!jobId },
  );

export const useApplyJob = (jobId: string, profileId: string) =>
  useMutate("post", `/jobs/${jobId}/apply`, [
    ["jobs"],
    ["jobs", "job", jobId],
    ["application_status", profileId, jobId],
    ["profile_applications", profileId],
  ]);
