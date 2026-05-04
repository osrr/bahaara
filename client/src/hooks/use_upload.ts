import { api } from "@/lib/api";
import { useMutation, useQuery } from "@tanstack/react-query";

export const useUploadMutation = () => {
  return useMutation({
    mutationFn: async (file: File) => {
      const { uploadUrl, key } = await api.post<{
        uploadUrl: string;
        key: string;
      }>("/storage/upload-url", { fileName: file.name });

      const response = await fetch(uploadUrl, {
        method: "PUT",
        body: file,
        headers: {
          "Content-Type": file.type,
        },
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Cloud upload failed");
      }

      return key;
    },
  });
};

export const useDeleteFileMutation = (bucket: string) => {
  return useMutation({
    mutationFn: async (key: string) => {
      const res = await api.delete(
        `/storage/delete?bucket=${bucket}&key=${encodeURIComponent(key)}`,
      );

      return res;
    },
    onSettled: () => {
      console.log("Delete request finished");
    },
  });
};

export const useAvatarUploadMutation = () => {
  return useMutation({
    mutationFn: async (file: File) => {
      const { uploadUrl, key } = await api.post<{
        uploadUrl: string;
        key: string;
      }>("/storage/avatar-upload-url", { fileName: file.name });

      const response = await fetch(uploadUrl, {
        method: "PUT",
        body: file,
        headers: {
          "Content-Type": file.type,
        },
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Cloud upload failed");
      }

      return key;
    },
  });
};

export const useSignedUrl = (key: string | null) => {
  return useQuery({
    queryKey: ["signed-url", key],
    queryFn: async () => {
      if (!key) return null;
      const { url } = await api.get<{ url: string }>(
        `/storage/signed-url?key=${key}`,
      );
      return url;
    },
    enabled: !!key,
    staleTime: 50 * 1000,
  });
};
