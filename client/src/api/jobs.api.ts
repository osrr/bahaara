import { api } from "@/lib/api";
import type { Job } from "@/types";
import type { JobContext, PaginatedResponse } from ".";

export const fetchJobs = async (page: number, filters: any) =>
  api.get<PaginatedResponse<Job>>("/jobs", { page, ...filters });

export const fetchJobContext = async (jobId: string) =>
  api.get<JobContext>(`/jobs/${jobId}/context`);
