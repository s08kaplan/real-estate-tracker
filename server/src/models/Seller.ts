import { Schema, model } from "mongoose";
import { contactSchema } from "./contact";

const sellerSchema = new Schema(
  {
    owner: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    fullName: { type: String, required: true, trim: true, maxlength: 100 },
    kind: { type: String, enum: ["individual", "company"], default: "individual" },
    companyName: { type: String, trim: true, maxlength: 120 },
    contacts: { type: [contactSchema], validate: (v: unknown[]) => v.length >= 1 },
    notes: { type: String, trim: true, maxlength: 2000 },
    status: { type: String, enum: ["active", "inactive"], default: "active" },
  },
  { timestamps: true },
);

export const Seller = model("Seller", sellerSchema);
