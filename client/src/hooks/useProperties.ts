import { keepPreviousData, queryOptions, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, toQueryString } from "~/lib/api";
import type { DashboardStats, Property } from "~/types";
import type { PropertySearch } from "~/schemas/property";
import type { toPropertyPayload } from "~/schemas/property";

export const dashboardQuery = queryOptions({
  queryKey: ["dashboard"],
  queryFn: async () => (await api<DashboardStats>("/dashboard")).data,
});

export const propertyListQuery = (search: PropertySearch) =>
  queryOptions({
    queryKey: ["properties", "list", search],
    queryFn: () => api<Property[]>(`/properties?${toQueryString({ ...search, limit: 10 })}`),
    placeholderData: keepPreviousData,
  });

export const propertyQuery = (id: string) =>
  queryOptions({
    queryKey: ["properties", "detail", id],
    queryFn: async () => (await api<Property>(`/properties/${id}`)).data,
  });

type Payload = ReturnType<typeof toPropertyPayload>;
export type ImageDraft = { files: File[]; keepImageIds: string[] };

// API takes multipart: JSON in `data`, files in `images`
function buildFormData(payload: Payload, { files, keepImageIds }: ImageDraft, isUpdate: boolean) {
  const fd = new FormData();
  fd.append("data", JSON.stringify(isUpdate ? { ...payload, keepImageIds } : payload));
  files.forEach((f) => fd.append("images", f));
  return fd;
}

function useInvalidate() {
  const qc = useQueryClient();
  return () => Promise.all([qc.invalidateQueries({ queryKey: ["properties"] }), qc.invalidateQueries({ queryKey: ["dashboard"] })]);
}

export function useCreateProperty() {
  const invalidate = useInvalidate();
  return useMutation({
    mutationFn: (v: { payload: Payload; images: ImageDraft }) =>
      api<Property>("/properties", { method: "POST", body: buildFormData(v.payload, v.images, false) }),
    onSuccess: invalidate,
  });
}

export function useUpdateProperty(id: string) {
  const invalidate = useInvalidate();
  return useMutation({
    mutationFn: (v: { payload: Payload; images: ImageDraft }) =>
      api<Property>(`/properties/${id}`, { method: "PATCH", body: buildFormData(v.payload, v.images, true) }),
    onSuccess: invalidate,
  });
}

export function useDeleteProperty() {
  const invalidate = useInvalidate();
  return useMutation({
    mutationFn: (id: string) => api<null>(`/properties/${id}`, { method: "DELETE" }),
    onSuccess: invalidate,
  });
}
