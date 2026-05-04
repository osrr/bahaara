import type { Job, JobApplication } from "@/types";
import { useFetch, useMutate } from "./use_query";
import { fetchJobs } from "@/api/jobs.api";
import { useQuery } from "@tanstack/react-query";
import type { JobContext, PaginatedResponse } from "@/api";
import { api } from "@/lib/api";

export const useJobs = (page: number, filters: any) =>
  useQuery<PaginatedResponse<Job>>({
    queryKey: ["jobs", page, filters],
    queryFn: () => fetchJobs(page, filters),
    placeholderData: (prevData) => prevData,
  });

export const useJobsByCompany = (companyId: string) =>
  useFetch<Job[]>(
    ["jobs", "company", companyId],
    `/jobs/company/${companyId}`,
    undefined,
    {
      enabled: !!companyId,
    },
  );
export const useJob = (id: string) =>
  useFetch<Job>(["jobs", "job", id], `/jobs/${id}`, undefined, {
    enabled: !!id,
  });

export const useJobContext = (id: string) =>
  useFetch<JobContext>(["job.context", id], `/jobs/${id}/context`, undefined, {
    enabled: !!id,
  });

export const useJobApplicants = (jobId: string, page: number) =>
  useQuery({
    queryKey: ["applicants", jobId, page],
    queryFn: () =>
      api.get<PaginatedResponse<JobApplication>>(`/jobs/${jobId}/applicants`, {
        jobId,
        page,
      }),
  });

export const useAppliedJobs = (userId: string, profileId: string) =>
  useFetch<JobApplication[]>(
    ["profile_jobs", profileId],
    `/jobs/profile/${profileId}`,
    undefined,
    {
      enabled: !!userId || !!profileId,
    },
  );

export const useCreateJob = () =>
  useMutate<Job>("post", "/jobs", [["jobs"], ["company"]]);
export const useUpdateJob = (id: string, companyId: string) =>
  useMutate<Job>("put", `/jobs/${id}`, [
    ["jobs"],
    ["job", id],
    ["job", "company", companyId],
  ]);
export const useDeleteJob = (id: string) =>
  useMutate<Job>("delete", `/jobs/${id}`, [["jobs"], ["job", id]]);
