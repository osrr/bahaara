import { supabase } from "../lib/supabase.ts";
import { RequestError } from "./error_handler.ts";

export const uploadFile = async (
  bucket: string,
  filePath: string,
  file: File,
) => {
  const { data, error } = await supabase.storage
    .from(bucket)
    .upload(filePath, file);

  if (error) {
    throw new RequestError(error.message, error.status!);
  } else {
    console.log(data);
    return data;
  }
};

export const getFilePublicUrl = async (bucket: string, filePath: string) => {
  const { data } = supabase.storage.from(bucket).getPublicUrl(filePath);

  if (!data) {
    throw new RequestError("File not found", 404);
  }

  return data.publicUrl;
};
