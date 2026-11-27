import { z } from "zod";
import { contactsInput } from "./common";

const base = {
  fullName: z.string().trim().min(2).max(100),
  kind: z.enum(["individual", "company"]).default("individual"),
  companyName: z.string().trim().max(120).optional(),
  contacts: contactsInput,
  notes: z.string().trim().max(2000).optional(),
};

export const sellerSchema = z.object({
  ...base,
  status: z.enum(["active", "inactive"]).default("active"),
});

export const buyerSchema = z
  .object({
    ...base,
    budgetMin: z.coerce.number().min(0).optional(),
    budgetMax: z.coerce.number().min(0).optional(),
    interestedIn: z.array(z.string().trim().min(1).max(40)).max(10).default([]),
    status: z.enum(["lead", "active", "closed"]).default("lead"),
  })
  .refine((b) => b.budgetMin == null || b.budgetMax == null || b.budgetMin <= b.budgetMax, {
    path: ["budgetMax"],
    message: "Max budget must be at least min budget",
  });
