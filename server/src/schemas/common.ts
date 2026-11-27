import { z } from "zod";
import { CONTACT_TYPES } from "../models/contact";

export const objectId = z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid id");

export const contactInput = z
  .object({
    type: z.enum(CONTACT_TYPES),
    value: z.string().trim().min(3, "Too short").max(120),
    label: z.string().trim().max(40).optional(),
    isPrimary: z.boolean().default(false),
  })
  .superRefine((c, ctx) => {
    if (c.type === "email" && !z.string().email().safeParse(c.value).success) {
      ctx.addIssue({ code: "custom", path: ["value"], message: "Invalid email" });
    }
    if (["phone", "mobile", "whatsapp"].includes(c.type) && !/^[+\d][\d\s()-]{6,}$/.test(c.value)) {
      ctx.addIssue({ code: "custom", path: ["value"], message: "Invalid phone number" });
    }
  });

export const contactsInput = z
  .array(contactInput)
  .min(1, "Add at least one contact")
  .max(10)
  .refine((list) => list.filter((c) => c.isPrimary).length <= 1, "Only one primary contact");
