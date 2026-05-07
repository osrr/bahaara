import { fetchMe } from "@/api/auth.api";
// import { useMe } from "@/hooks/use_auth";
import { api } from "@/lib/api";
import { queryClient } from "@/query_client";
import type { ShipWithCompany } from "@shared/types";
import { redirect } from "react-router";

export const editShipLoader = async (id: string) => {
  const me = await queryClient.ensureQueryData({
    queryKey: ["me"],
    queryFn: fetchMe,
  });

  if (!me) {
    throw redirect(`/vessels/${id}`);
  }

  console.log(me);

  const ship = await queryClient.ensureQueryData({
    queryKey: ["ship", id],
    queryFn: () => api.get<ShipWithCompany>(`/ships/${id}`),
  });

  if (ship.ownerId !== me.user.companyId) {
    throw redirect(`/vessels/${id}`);
  }

  console.log(ship);

  return ship;
};
