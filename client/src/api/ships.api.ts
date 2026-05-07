import { useQuery } from "@tanstack/react-query";
import type { PaginatedResponse } from ".";
import type { Ship } from "@shared/types";
import { api } from "@/lib/api";

export const fetchShips = (page: number, filters: any) =>
  api.get<PaginatedResponse<Ship>>("/ships", { page, ...filters });
