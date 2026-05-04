import type { PaginatedResponse } from "@/api";
import { fetchJobContext, fetchJobs } from "@/api/jobs.api";
import { api } from "@/lib/api";
import { queryClient } from "@/query_client";
import type { JobApplication } from "@/types";
import { redirect } from "react-router";

export const jobsLoader = async (page: number, filters: any) => {
  return await queryClient.ensureQueryData({
    queryKey: ["jobs", page, filters],
    queryFn: () => fetchJobs(page, filters),
  });
};

export const jobContextLoader = async (jobId: string) => {
  return await queryClient.ensureQueryData({
    queryKey: ["job.context", jobId],
    queryFn: () => fetchJobContext(jobId),
  });
};

export const editJobLoader = async (jobId: string) => {
  const context = await jobContextLoader(jobId);

  if (!context.isOwner) {
    throw redirect(`/jobs/${jobId}`);
  }

  return context;
};

export const jobApplicationsLoader = async (jobId: string, page: number) => {
  const response = await queryClient.ensureQueryData({
    queryKey: ["applicants", jobId, page],
    queryFn: () =>
      api.get<PaginatedResponse<JobApplication>>(`/jobs/${jobId}/applicants`, {
        jobId,
        page,
      }),
  });

  if (!response.meta.isOwner) {
    throw redirect(`/jobs/${jobId}`);
  }

  return response;
};
