import { z } from "zod";
import type { Party } from "~/types";
import { contactFormSchema } from "./contact";

const optionalNumber = z
  .string()
  .refine((v) => v === "" || (!Number.isNaN(Number(v)) && Number(v) >= 0), "Enter a positive number");

// Form schema (strings, as inputs give them). The API payload is built by toPartyPayload.
export const partyFormSchema = z
  .object({
    fullName: z.string().trim().min(2, "Enter a name"),
    kind: z.enum(["individual", "company"]),
    companyName: z.string().trim().max(120),
    contacts: z.array(contactFormSchema).min(1, "Add at least one contact"),
    notes: z.string().max(2000),
    status: z.string(),
    // buyer only
    budgetMin: optionalNumber,
    budgetMax: optionalNumber,
    interestedIn: z.string().max(200),
  })
  .refine((v) => v.budgetMin === "" || v.budgetMax === "" || Number(v.budgetMin) <= Number(v.budgetMax), {
    path: ["budgetMax"],
    message: "Max must be at least the min budget",
  });
export type PartyFormValues = z.infer<typeof partyFormSchema>;

export const partyDefaults = (party?: Party | null, kind: "buyers" | "sellers" = "buyers"): PartyFormValues => ({
  fullName: party?.fullName ?? "",
  kind: party?.kind ?? "individual",
  companyName: party?.companyName ?? "",
  contacts: party?.contacts.map(({ _id, ...c }) => ({ ...c, label: c.label ?? "" })) ?? [
    { type: "mobile", value: "", label: "", isPrimary: true },
  ],
  notes: party?.notes ?? "",
  status: party?.status ?? (kind === "buyers" ? "lead" : "active"),
  budgetMin: party?.budgetMin?.toString() ?? "",
  budgetMax: party?.budgetMax?.toString() ?? "",
  interestedIn: party?.interestedIn?.join(", ") ?? "",
});

export function toPartyPayload(v: PartyFormValues, kind: "buyers" | "sellers") {
  const base = {
    fullName: v.fullName,
    kind: v.kind,
    companyName: v.kind === "company" && v.companyName ? v.companyName : undefined,
    contacts: v.contacts.map((c) => ({ ...c, label: c.label || undefined })),
    notes: v.notes || undefined,
    status: v.status,
  };
  if (kind === "sellers") return base;
  return {
    ...base,
    budgetMin: v.budgetMin === "" ? undefined : Number(v.budgetMin),
    budgetMax: v.budgetMax === "" ? undefined : Number(v.budgetMax),
    interestedIn: v.interestedIn.split(",").map((s) => s.trim()).filter(Boolean),
  };
}
