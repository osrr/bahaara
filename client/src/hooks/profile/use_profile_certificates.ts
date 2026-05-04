import type { ProfileCertificatesResponse } from "@/api";
import type { Certificate } from "../../types";
import { useFetch, useMutate } from "../use_query";

export const useProfileCertificates = (profileId: string) =>
  useFetch<ProfileCertificatesResponse>(
    ["profile.certs", profileId],
    `/profile/${profileId}/certificates`,
    undefined,
    {
      enabled: !!profileId,
    },
  );

export const useCreateProfileCertificate = (profileId: string) =>
  useMutate<Certificate>("post", `/profile/${profileId}/certificates`, [
    ["profile.certs"],
    ["profile.certs", "profile", profileId],
  ]);

export const useDeleteProfileCertificate = (id: string, profileId: string) =>
  useMutate("delete", `/profile/${profileId}/certificates/${id}`, [
    ["profile.certs"],
    ["profile.certs", "profile", profileId],
  ]);

// export const useProfileCertificates = (profileId: string) => {
//   const [certificates, setCertificates] = useState<Certificate[]>([]);
//   const [loading, setLoading] = useState(true);

//   const fetchCertificates = async () => {
//     try {
//       const res = await axios.get(`/profile/${profileId}/certificates`);
//       setCertificates(res.data);
//     } catch (err) {
//       if (axios.isAxiosError(err)) {
//         toast.error(err.response?.data.message ?? "Something went wrong");
//       }

//       toast.error("Something went wrong");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const addCertificate = async (data: Certificate) => {
//     await axios.post(`/profile/${profileId}/certificates`, {
//       name: data.name,
//       issuedBy: data.issuedBy,
//       issuedAt: data.issuedAt,
//       expiresAt: data.expiresAt,
//     });
//     await fetchCertificates();
//   };

//   const deleteCertificate = async (certificateId: string) => {
//     await axios.delete(`/profile/${profileId}/certificates/${certificateId}`);
//     await fetchCertificates();
//   };

//   useEffect(() => {
//     fetchCertificates();
//   }, [profileId]);

//   return {
//     refetchCertificates: fetchCertificates,
//     addCertificate,
//     deleteCertificate,
//     certificates,
//     loading,
//   };
// };
