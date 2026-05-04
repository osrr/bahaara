import { supabase } from "./supabase";

export const uploadProfileImage = async (
  file: File,
  userId: string,
): Promise<string> => {
  const fileExt = file.name.split(".").pop();
  const filePath = `${userId}.${fileExt}`;

  const { error } = await supabase.storage
    .from("Avatars")
    .upload(filePath, file, { upsert: true });

  if (error) {
    throw new Error(error.message);
  }

  const { data } = supabase.storage.from("Avatars").getPublicUrl(filePath);

  return data.publicUrl;
};

export const uploadFile = async (
  bucket: string,
  filePath: string,
  file: File,
) => {
  const { data, error } = await supabase.storage
    .from(bucket)
    .upload(filePath, file);

  if (error) {
    throw new Error(error.message);
  } else {
    console.log(data);

    return data;
  }
};

export const getFilePublicURL = async (bucket: string, filePath: string) => {
  const { data } = await supabase.storage.from(bucket).getPublicUrl(filePath);

  if (!data) {
    throw new Error(`${filePath} not found.`);
  }

  return data.publicUrl;
};
