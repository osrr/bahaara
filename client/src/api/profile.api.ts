import { api } from "@/lib/api";
import type { ProfileApplicationsContext, ProfileContext } from ".";

export const fetchProfileContext = async (id: string) =>
  api.get<ProfileContext>(`/profile/${id}/context`);

export const fetchProfileApplications = async (id: string) =>
  api.get<ProfileApplicationsContext>(`/applications/profile/${id}`);
