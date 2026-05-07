import { fetchMe } from "@/api/auth.api";
import {
  fetchProfileApplications,
  fetchProfileContext,
} from "@/api/profile.api";
import { queryClient } from "@/query_client";
import { redirect } from "react-router";

export const profileContextLoader = async (profileId: string) => {
  console.log("What is the profileId:", profileId);

  if (!profileId || profileId === "null") {
    console.log("Should redirect to create page");
    throw redirect("/profile/create");
  }

  const context = await queryClient.ensureQueryData({
    queryKey: ["profile.context", profileId],
    queryFn: () => fetchProfileContext(profileId),
  });

  if (!context) throw redirect("/profile/create");

  return context;
};

export const editProfileLoader = async (profileId: string) => {
  const context = await profileContextLoader(profileId);

  if (!context.isOwner) {
    throw redirect(`/profile/${profileId}`);
  }

  return context;
};

export const profileApplicationsLoader = async (profileId: string) => {
  const context = await queryClient.ensureQueryData({
    queryKey: ["profile.applications", profileId],
    queryFn: () => fetchProfileApplications(profileId),
  });

  if (!context.isOwner) {
    throw redirect(`/profile/${profileId}`);
  }

  return context;
};
