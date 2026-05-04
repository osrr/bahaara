import { api } from "@/lib/api";
import type { MeContext } from ".";

export const fetchMe = async () => api.get<MeContext>("/auth/me");
