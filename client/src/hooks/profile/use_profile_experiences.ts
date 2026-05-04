import type { ProfileExperienceResponse } from "@/api";
import type { Experience } from "../../types";
import { useFetch, useMutate } from "../use_query";

export const useProfileExperiences = (profileId: string) =>
  useFetch<ProfileExperienceResponse>(
    ["profile.exps", profileId],
    `/profile/${profileId}/experiences`,
    undefined,
    {
      enabled: !!profileId,
    },
  );

export const useCreateExperience = (profileId: string) =>
  useMutate<Experience>("post", `/profile/${profileId}/experiences`, [
    ["profile.exps"],
    ["profile_exps", "profile", profileId],
  ]);

export const useDeleteExperience = (id: string, profileId: string) =>
  useMutate("delete", `/profile/${profileId}/experiences/${id}`, [
    ["profile.exps"],
    ["profile.exps", "profile", profileId],
  ]);
// export const useProfileExperiences = (profileId: string) => {
//   const [experiences, setExperiences] = useState<Experience[]>([]);
//   const [loading, setLoading] = useState(true);

//   const fetchExperiences = async () => {
//     try {
//       const res = await axios.get(`/profile/${profileId}/experiences`);
//       setExperiences(res.data);
//     } catch (err) {
//       if (axios.isAxiosError(err)) {
//         toast.error(err.response?.data.message ?? "Something went wrong");
//       }

//       toast.error("Something went wrong");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const addExperience = async (data: Experience) => {
//     await axios.post(`/profile/${profileId}/experiences`, {
//       company: data.company,
//       jobRole: data.jobRole,
//       startDate: data.startDate,
//       endDate: data.endDate,
//       description: data.description,
//     });
//     await fetchExperiences();
//   };

//   const deleteExperience = async (experienceId: string) => {
//     await axios.delete(`/profile/${profileId}/experiences/${experienceId}`);
//     await fetchExperiences();
//   };

//   useEffect(() => {
//     fetchExperiences();
//   }, [profileId]);

//   return {
//     refetch: fetchExperiences,
//     addExperience,
//     deleteExperience,
//     experiences,
//     loading,
//   };
// };
