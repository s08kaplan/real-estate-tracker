import { z } from "zod";
import { PROPERTY_STATUS, PROPERTY_TYPES } from "../models/Property";
import { objectId } from "./common";

export const propertySchema = z.object({
  title: z.string().trim().min(3).max(120),
  description: z.string().trim().max(5000).default(""),
  fee: z.coerce.number().min(0),
  currency: z.enum(["TRY", "USD", "EUR"]).default("TRY"),
  listingType: z.enum(["sale", "rent"]).default("sale"),
  propertyType: z.enum(PROPERTY_TYPES).default("apartment"),
  status: z.enum(PROPERTY_STATUS).default("available"),
  address: z
    .object({
      city: z.string().trim().max(60).optional(),
      district: z.string().trim().max(60).optional(),
      street: z.string().trim().max(160).optional(),
    })
    .default({}),
  rooms: z.coerce.number().int().min(0).max(50).optional(),
  bathrooms: z.coerce.number().int().min(0).max(50).optional(),
  areaM2: z.coerce.number().min(0).optional(),
  features: z.array(z.string().trim().min(1).max(40)).max(20).default([]),
  seller: objectId.nullish(),
  buyer: objectId.nullish(),
});

export const propertyUpdateSchema = propertySchema.partial().extend({
  // ids of already-uploaded images the user wants to keep; the rest are removed
  keepImageIds: z.array(objectId).optional(),
});
