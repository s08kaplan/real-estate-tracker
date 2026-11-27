import { Schema } from "mongoose";

export const CONTACT_TYPES = ["phone", "mobile", "whatsapp", "email", "telegram", "address", "other"] as const;

// Shared by Buyer and Seller
export const contactSchema = new Schema(
  {
    type: { type: String, enum: CONTACT_TYPES, required: true },
    value: { type: String, required: true, trim: true, maxlength: 120 },
    label: { type: String, trim: true, maxlength: 40 },
    isPrimary: { type: Boolean, default: false },
  },
  { _id: true },
);
