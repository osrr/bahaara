import type { CompanyProfile } from "@/types";
import { useFetch, useMutate } from "./use_query";
import type { CompanyContext, PaginatedResponse } from "@/api";

export const useCompanies = (page: number, filters: any) =>
  useFetch<PaginatedResponse<CompanyProfile>>(
    ["companies", page, filters],
    "/companies",
  );

export const useCompany = (id: string) =>
  useFetch<CompanyProfile>(["company", id], `/companies/${id}`, undefined, {
    enabled: !!id,
  });

export const useCompanyContext = (id: string) => {
  return useFetch<CompanyContext>(
    ["company.context", id],
    `/companies/${id}/context`,
    undefined,
    {
      enabled: !!id,
    },
  );
};

export const useCompanyByUserId = (userId: string) =>
  useFetch<CompanyProfile>(
    ["company", "user", userId],
    `/companies/user/${userId}`,
    undefined,
    {
      enabled: !!userId,
    },
  );

export const useCreateCompany = () =>
  useMutate<CompanyProfile>("post", "/companies", [["companies"]]);

export const useUpdateCompany = (id: string) =>
  useMutate<CompanyProfile>("put", `/companies/${id}`, [
    ["companies"],
    ["companies", "company", id],
  ]);
// const useCompanies = () => {
//   const [companies, setCompanies] = useState<CompanyProfile[]>([]);
//   const [company, setCompany] = useState<CompanyProfile | null>(null);
//   const [loading, setLoading] = useState(true);

//   const fetchCompanies = async () => {
//     setLoading(true);
//     try {
//       const res = await axios.get("/companies");
//       setCompanies(res.data);
//     } catch (err) {
//       console.log(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchCompanyByUserId = async (userId: string) => {
//     setLoading(true);
//     try {
//       const res = await axios.get(`/companies/user/${userId}`);
//       console.log(res.data);
//       setCompany(res.data);
//     } catch (err) {
//       console.log(err);
//       setCompany(null);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchCompanyById = async (userId: string) => {
//     setLoading(true);
//     try {
//       const res = await axios.get(`/companies/user/${userId}`);
//       console.log(res.data);
//       setCompany(res.data);
//     } catch (err) {
//       console.log(err);
//       setCompany(null);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchCompanies();
//   }, []);

//   return {
//     refetch: fetchCompanies,
//     refetchById: fetchCompanyById,
//     refetchByUserId: fetchCompanyByUserId,
//     companies,
//     company,
//     loading,
//   };
// };

// export default useCompanies;
