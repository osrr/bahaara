import { useFetch, useMutate } from "./use_query";
import type { PaginatedResponse } from "@/api";
import { fetchShips } from "@/api/ships.api";
import type { Ship, ShipWithCompany } from "@shared/types";
import { useQuery } from "@tanstack/react-query";

export const useShips = (page: number, filters: any) =>
  useQuery<PaginatedResponse<Ship>>({
    queryKey: ["ships", page, filters],
    queryFn: () => fetchShips(page, filters),
    placeholderData: (prevData) => prevData,
  });

export const useShip = (id: string) =>
  useFetch<ShipWithCompany>(["ship", id], `/ships/${id}`, undefined, {
    enabled: !!id,
  });

export const useClaimShip = (id: string) =>
  useMutate("put", `/ships/${id}/claim`, [["ships"], ["ship"]]);

export const useCreateShip = () =>
  useMutate<Ship>("post", "/ships", [["ships"]]);
export const useUpdateShip = (id: string) =>
  useMutate<Ship>("put", `/ships/${id}`, [["ships"], ["ship"]]);
export const useDeleteShip = (id: string) =>
  useMutate("delete", `/ships/${id}`, [["ships"]]);

// const useShips = () => {
//   const [ships, setShips] = useState<Ship[]>([]);
//   const [ship, setShip] = useState<Ship | null>(null);
//   const [loading, setLoading] = useState(true);

//   const fetchShips = async () => {
//     setLoading(true);
//     try {
//       const res = await axios.get("/ships");
//       setShips(res.data);
//     } catch (err) {
//       console.log(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchShipById = async (shipId: string) => {
//     setLoading(true);
//     try {
//       const res = await axios.get(`/ships/${shipId}`);
//       console.log(res.data);
//       setShip(res.data);
//     } catch (err) {
//       console.log(err);
//       setShip(null);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchShips();
//   }, []);

//   return {
//     refetch: fetchShips,
//     refetchById: fetchShipById,
//     ships,
//     ship,
//     loading,
//   };
// };

// export default useShips;
