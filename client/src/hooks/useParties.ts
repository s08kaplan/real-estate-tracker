import { keepPreviousData, queryOptions, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, toQueryString } from "~/lib/api";
import type { Party, PartyKind } from "~/types";

export const partyListQuery = (kind: PartyKind, params: { page?: number; q?: string; limit?: number }) =>
  queryOptions({
    queryKey: [kind, "list", params],
    queryFn: () => api<Party[]>(`/${kind}?${toQueryString({ limit: 10, ...params })}`),
    placeholderData: keepPreviousData,
  });

export function useSaveParty(kind: PartyKind, id?: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: unknown) =>
      id ? api<Party>(`/${kind}/${id}`, { method: "PATCH", body }) : api<Party>(`/${kind}`, { method: "POST", body }),
    onSuccess: () => qc.invalidateQueries({ queryKey: [kind] }),
  });
}

export function useDeleteParty(kind: PartyKind) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => api<null>(`/${kind}/${id}`, { method: "DELETE" }),
    onSuccess: () => qc.invalidateQueries({ queryKey: [kind] }),
  });
}
