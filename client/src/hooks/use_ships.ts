import type { Ship } from "@/types";
import { useFetch, useMutate } from "./use_query";
import type { PaginatedResponse } from "@/api";

export const useShips = (page: number, filters: any) =>
  useFetch<PaginatedResponse<Ship>>(["ships", page, filters], "/ships");

export const useShip = (id: string) =>
  useFetch<Ship>(["ships", "ship", id], `/ships/${id}`, undefined, {
    enabled: !!id,
  });

export const useCreateShip = () =>
  useMutate<Ship>("post", "/ships", [["ships"]]);
export const useUpdateShip = (id: string) =>
  useMutate<Ship>("put", `/ships/${id}`, [["ships"], ["ship"]]);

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
