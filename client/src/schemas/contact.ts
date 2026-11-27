import { z } from "zod";

export const contactFormSchema = z
  .object({
    type: z.enum(["phone", "mobile", "whatsapp", "email", "telegram", "address", "other"]),
    value: z.string().trim().min(3, "Enter a value"),
    label: z.string().trim().max(40),
    isPrimary: z.boolean(),
  })
  .superRefine((c, ctx) => {
    if (c.type === "email" && !z.string().email().safeParse(c.value).success)
      ctx.addIssue({ code: "custom", path: ["value"], message: "Enter a valid email" });
    if (["phone", "mobile", "whatsapp"].includes(c.type) && !/^[+\d][\d\s()-]{6,}$/.test(c.value))
      ctx.addIssue({ code: "custom", path: ["value"], message: "Enter a valid phone number" });
  });

export const emptyContact = { type: "mobile", value: "", label: "", isPrimary: false } as const;
