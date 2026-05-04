import { api } from "@/lib/api";
import type { ProfileApplicationsContext, ProfileContextType } from ".";

export const fetchProfileContext = async (id: string) =>
  api.get<ProfileContextType>(`/profile/${id}/context`);

export const fetchProfileApplications = async (id: string) =>
  api.get<ProfileApplicationsContext>(`/applications/profile/${id}`);
