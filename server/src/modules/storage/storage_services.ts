import { supabase } from "@/shared/lib/supabase.ts";

export const storageServices = {
  getAvatarUploadUrl: async (userId: string, fileName: string) => {
    const fileExt = fileName.split(".").pop();
    const path = `${userId}/${Date.now()}.${fileExt}`;

    const { data, error } = await supabase.storage
      .from("avatars")
      .createSignedUploadUrl(path);

    if (error) throw error;

    return {
      uploadUrl: data.signedUrl,
      key: path,
    };
  },

  getUploadUrl: async (userId: string, fileName: string) => {
    const fileExt = fileName.split(".").pop();
    const path = `${userId}/${Date.now()}.${fileExt}`;

    const { data, error } = await supabase.storage
      .from("maritime-vault")
      .createSignedUploadUrl(path);

    if (error) throw error;

    return {
      uploadUrl: data.signedUrl,
      key: path,
    };
  },

  getSignedUrl: async (key: string, download: boolean = false) => {
    const { data, error } = await supabase.storage
      .from("maritime-vault")
      .createSignedUrl(key, 3600, {
        download: download,
      });

    if (error) throw error;

    return data?.signedUrl;
  },

  /**
   *
   * @param bucket what bucket file is stored in?
   * @param key the full key folder+file.ext
   * @returns
   */
  delete: async (bucket: string, key: string) => {
    const { data, error } = await supabase.storage.from(bucket).remove([key]);

    if (error) throw error;

    if (!data || data.length === 0) {
      console.warn(
        "No file was found to delete at this key:",
        key,
        "in bucket:",
        bucket,
      );
      return false;
    }

    return true;
  },
};
