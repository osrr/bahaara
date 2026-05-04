import type { Education } from "../../types";
import { useFetch, useMutate } from "../use_query";

export const useProfileEducations = (profileId: string) =>
  useFetch<Education[]>(
    ["profile.educations", profileId],
    `/profile/${profileId}/education`,
    undefined,
    {
      enabled: !!profileId,
    },
  );

export const useCreateEducation = (profileId: string) =>
  useMutate<Education>("post", `/profile/${profileId}/education`, [
    ["profile.educations"],
    ["profile.educations", "profile", profileId],
  ]);

export const useDeleteEducation = (id: string, profileId: string) =>
  useMutate<Education>("delete", `/profile/${profileId}/education/${id}`, [
    ["profile.educations"],
    ["profile.educations", "profile", profileId],
  ]);
// export const useProfileEducation = (profileId: string) => {
//   const [educations, setEducations] = useState<Education[]>([]);
//   const [loading, setLoading] = useState(true);
//   //   const [error, setError] = useState<string | null>(null);

//   const fetchEducations = async () => {
//     try {
//       const res = await axios.get(`/profile/${profileId}/education`);
//       setEducations(res.data);
//     } catch (err) {
//       if (axios.isAxiosError(err)) {
//         toast.error(err.response?.data.message ?? "Something went wrong");
//       }
//       toast.error("Something went wrong");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const addEducation = async (data: Education) => {
//     await axios.post(`/profile/${profileId}/education`, {
//       institution: data.institution,
//       degree: data.degree,
//       startDate: data.startDate,
//       endDate: data.endDate,
//     });
//     await fetchEducations();
//   };

//   const removeEducation = async (educationId: string) => {
//     await axios.delete(`/profile/${profileId}/education/${educationId}`);
//     await fetchEducations();
//   };

//   useEffect(() => {
//     fetchEducations();
//   }, [profileId]);

//   return {
//     refetch: fetchEducations,
//     addEducation,
//     removeEducation,
//     educations,
//     loading,
//   };
// };
