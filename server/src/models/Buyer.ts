import { Schema, model } from "mongoose";
import { contactSchema } from "./contact";

const buyerSchema = new Schema(
  {
    owner: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    fullName: { type: String, required: true, trim: true, maxlength: 100 },
    kind: { type: String, enum: ["individual", "company"], default: "individual" },
    companyName: { type: String, trim: true, maxlength: 120 },
    contacts: { type: [contactSchema], validate: (v: unknown[]) => v.length >= 1 },
    notes: { type: String, trim: true, maxlength: 2000 },
    // buyer-specific
    budgetMin: { type: Number, min: 0 },
    budgetMax: { type: Number, min: 0 },
    interestedIn: { type: [String], default: [] },
    status: { type: String, enum: ["lead", "active", "closed"], default: "lead" },
  },
  { timestamps: true },
);

export const Buyer = model("Buyer", buyerSchema);
