import { useContext } from "react";
import { AuthContext } from "../context/auth_context";
import { useFetch, useMutate } from "./use_query";
import { useQueryClient } from "@tanstack/react-query";
import type { MeContext } from "@/api";

export const useMe = () =>
  useFetch<MeContext>(["me"], "/auth/me", undefined, {
    retry: false,
    staleTime: Infinity,
  });

export const useLogin = () =>
  useMutate<MeContext>("post", "/auth/login", [["me"]]);

export const useRegister = () =>
  useMutate<MeContext>("post", "/auth/register", [["me"]]);

export const useLogout = () => useMutate("post", "/auth/logout", [["me"]]);

// export const Logout = async () => {
//   const queryClient = useQueryClient();
//   const { mutateAsync: logout } = useLogout();

//   await logout({});
//   queryClient.invalidateQueries({ queryKey: ["auth_me"] });
// };

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
};

// export const useAuth = () =>
//   useFetch<{
//     id: string;
//     email: string;
//     hasProfile: boolean;
//     role: string;
//     profile: string | null;
//     companyId: string | null;
//   }>(["auth_me"], `/auth/me`, undefined, {
//     retry: false,
//     staleTime: Infinity,
//   });

// export
