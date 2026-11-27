import { queryOptions, useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { api } from "~/lib/api";
import type { User } from "~/types";

export const meQuery = queryOptions({
  queryKey: ["me"],
  queryFn: async () => (await api<User>("/auth/me")).data,
  staleTime: 5 * 60_000,
  retry: false,
});

// login, register and Google sign-in all end the same way: cache the user, go to the dashboard
function useSessionMutation<TBody>(path: string) {
  const qc = useQueryClient();
  const navigate = useNavigate();
  return useMutation({
    mutationFn: (body: TBody) => api<User>(path, { method: "POST", body }),
    onSuccess: ({ data }) => {
      qc.setQueryData(meQuery.queryKey, data);
      navigate({ to: "/dashboard" });
    },
  });
}

export const useLogin = () => useSessionMutation<{ email: string; password: string }>("/auth/login");
export const useRegister = () => useSessionMutation<{ name: string; email: string; password: string }>("/auth/register");
export const useGoogleLogin = () => useSessionMutation<{ credential: string }>("/auth/google");

export function useLogout() {
  const qc = useQueryClient();
  const navigate = useNavigate();
  return useMutation({
    mutationFn: () => api<null>("/auth/logout", { method: "POST" }),
    onSettled: () => {
      qc.clear();
      navigate({ to: "/login" });
    },
  });
}
