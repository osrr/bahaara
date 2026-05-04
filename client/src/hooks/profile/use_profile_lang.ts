import type { ProfileLanguage } from "@/types";
import { useFetch, useMutate } from "../use_query";
import type { LangsResponse } from "@/api";

export const useLangs = () => useFetch<LangsResponse>(["langs"], "/langs");

export const useProfileLangs = (profileId: string) =>
  useFetch<ProfileLanguage[]>(
    ["profile.langs", profileId],
    `/profile/${profileId}/langs`,
    undefined,
    {
      enabled: !!profileId,
    },
  );

export const useCreateLang = (profileId: string) =>
  useMutate<ProfileLanguage>("post", `/profile/${profileId}/langs`, [
    ["langs"],
    ["profile.langs"],
    ["lang"],
    ["lang", "langs", "profile", profileId],
  ]);

export const useDeleteLang = (id: string, profileId: string) =>
  useMutate("delete", `/profile/${profileId}/langs/${id}`, [
    ["profile.langs"],
    ["lang", id],
    ["langs", "lang", "profile", profileId],
  ]);

// export const useProfileLangs = (profileId: string) => {
//   const [langs, setLangs] = useState<ProfileLanguage[]>([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   const fetchLangs = async () => {
//     try {
//       const data = await getProfileLangs(profileId);
//       setLangs(data);
//     } catch (err) {
//       setError("Failed to fetch languages");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const addLang = async (data: LangFormData) => {
//     await addProfileLang(profileId, data as ProfileLanguage);
//     await fetchLangs();
//   };

//   const removeLang = async (languageId: string) => {
//     await removeProfileLang(profileId, languageId);
//     await fetchLangs();
//   };

//   useEffect(() => {
//     fetchLangs();
//   }, [profileId]);

//   return { langs, loading, error, addLang, removeLang, refetch: fetchLangs };
// };
