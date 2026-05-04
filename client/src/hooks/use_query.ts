import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";

export const useFetch = <T>(
  key: (string | number | object)[],
  url: string,
  params?: object,
  options?: object,
) => {
  return useQuery<T>({
    queryKey: Array.isArray(key) ? key : [key],
    queryFn: () => api.get<T>(url, params),
    staleTime: 1000 * 60 * 5,
    ...options,
  });
};

export const useMutate = <T>(
  method: "post" | "put" | "delete",
  url: string,
  invalidateKeys?: string[][],
) => {
  const queryClient = useQueryClient();
  return useMutation<T, Error, any>({
    mutationFn: (data) =>
      method === "delete" ? api.delete<T>(url) : api[method]<T>(url, data),
    onSuccess: () => {
      invalidateKeys?.forEach((key) =>
        queryClient.invalidateQueries({ queryKey: key, exact: false }),
      );
    },
  });
};
