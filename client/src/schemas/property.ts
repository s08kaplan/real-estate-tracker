import { z } from "zod";
import type { Property } from "~/types";

const optionalInt = z.string().refine((v) => v === "" || /^\d{1,3}$/.test(v), "Whole number, 0 to 999");

export const propertyFormSchema = z.object({
  title: z.string().trim().min(3, "Give it a title of at least 3 characters").max(120),
  description: z.string().max(5000, "Keep it under 5000 characters"),
  fee: z.string().refine((v) => v !== "" && !Number.isNaN(Number(v)) && Number(v) >= 0, "Enter a valid amount"),
  currency: z.enum(["TRY", "USD", "EUR"]),
  listingType: z.enum(["sale", "rent"]),
  propertyType: z.string(),
  status: z.enum(["available", "reserved", "sold", "rented"]),
  city: z.string().max(60),
  district: z.string().max(60),
  street: z.string().max(160),
  rooms: optionalInt,
  bathrooms: optionalInt,
  areaM2: z.string().refine((v) => v === "" || (!Number.isNaN(Number(v)) && Number(v) >= 0), "Enter a valid area"),
  features: z.array(z.string()).max(20),
  seller: z.string(),
  buyer: z.string(),
});
export type PropertyFormValues = z.infer<typeof propertyFormSchema>;

export const propertyDefaults = (p?: Property): PropertyFormValues => ({
  title: p?.title ?? "",
  description: p?.description ?? "",
  fee: p?.fee?.toString() ?? "",
  currency: p?.currency ?? "TRY",
  listingType: p?.listingType ?? "sale",
  propertyType: p?.propertyType ?? "apartment",
  status: p?.status ?? "available",
  city: p?.address?.city ?? "",
  district: p?.address?.district ?? "",
  street: p?.address?.street ?? "",
  rooms: p?.rooms?.toString() ?? "",
  bathrooms: p?.bathrooms?.toString() ?? "",
  areaM2: p?.areaM2?.toString() ?? "",
  features: p?.features ?? [],
  seller: p?.seller?._id ?? "",
  buyer: p?.buyer?._id ?? "",
});

const num = (v: string) => (v === "" ? undefined : Number(v));

export function toPropertyPayload(v: PropertyFormValues) {
  return {
    title: v.title,
    description: v.description,
    fee: Number(v.fee),
    currency: v.currency,
    listingType: v.listingType,
    propertyType: v.propertyType,
    status: v.status,
    address: { city: v.city, district: v.district, street: v.street },
    rooms: num(v.rooms),
    bathrooms: num(v.bathrooms),
    areaM2: num(v.areaM2),
    features: v.features,
    seller: v.seller || null,
    buyer: v.buyer || null,
  };
}

export const propertySearchSchema = z.object({
  page: z.coerce.number().int().min(1).catch(1),
  q: z.string().catch("").optional(),
  status: z.enum(["available", "reserved", "sold", "rented"]).optional().catch(undefined),
  listingType: z.enum(["sale", "rent"]).optional().catch(undefined),
  sort: z.enum(["newest", "oldest", "fee_asc", "fee_desc"]).catch("newest"),
});
export type PropertySearch = z.infer<typeof propertySearchSchema>;
