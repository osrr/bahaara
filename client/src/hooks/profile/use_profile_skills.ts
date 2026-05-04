import type { SkillsResponse } from "@/api";
import type { ProfileSkill } from "../../types";
import { useFetch, useMutate } from "../use_query";

export const useSkills = () =>
  useFetch<SkillsResponse>(["skills"], "/skills", undefined, undefined);

export const useProfileSkills = (profileId: string) =>
  useFetch<ProfileSkill[]>(
    ["profile.skills", profileId],
    `/profile/${profileId}/skills`,
    undefined,
    {
      enabled: !!profileId,
    },
  );

export const useCreateProfileSkill = (profileId: string) =>
  useMutate<ProfileSkill>("post", `/profile/${profileId}/skills`, [
    ["profile.skills"],
    ["profile.skills", "profile", profileId],
  ]);

export const useDeleteProfileSkill = (id: string, profileId: string) =>
  useMutate("delete", `/profile/${profileId}/skills/${id}`, [
    ["profile.skills"],
    ["profile.skills", "profile", profileId],
  ]);

// const useProfileSkills = (profileId: string) => {
//   const [skills, setSkills] = useState<ProfileSkill[]>([]);
//   const [loading, setLoading] = useState(true);

//   const fetchSkills = async () => {
//     try {
//       const res = await axios.get(`/profile/${profileId}/skills`);
//       setSkills(res.data);
//     } catch (err) {
//       if (axios.isAxiosError(err)) {
//         toast.error(err.response?.data.message ?? "Failed to fetch skills");
//       }

//       toast.error("Something went wrong");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const addSkill = async (data: AddProfileSkill) => {
//     await axios.post(`/profile/${profileId}/skills`, {
//       skillName: data.skillName,
//       skillLevel: data.skillLevel,
//     });
//     await fetchSkills();
//   };

//   const deleteSkill = async (skillId: string) => {
//     await axios.delete(`/profile/${profileId}/skills/${skillId}`);
//     await fetchSkills();
//   };

//   useEffect(() => {
//     fetchSkills();
//   }, [profileId]);

//   return { refetch: fetchSkills, addSkill, deleteSkill, skills, loading };
// };

// export default useProfileSkills;
