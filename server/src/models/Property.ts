import { Schema, model } from "mongoose";

export const PROPERTY_TYPES = ["apartment", "house", "villa", "land", "office", "shop", "other"] as const;
export const PROPERTY_STATUS = ["available", "reserved", "sold", "rented"] as const;

const imageSchema = new Schema(
  { url: { type: String, required: true }, filename: { type: String, required: true } },
  { _id: true },
);

const propertySchema = new Schema(
  {
    owner: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    title: { type: String, required: true, trim: true, maxlength: 120 },
    description: { type: String, trim: true, maxlength: 5000, default: "" },
    fee: { type: Number, required: true, min: 0 },
    currency: { type: String, enum: ["TRY", "USD", "EUR"], default: "TRY" },
    listingType: { type: String, enum: ["sale", "rent"], default: "sale" },
    propertyType: { type: String, enum: PROPERTY_TYPES, default: "apartment" },
    status: { type: String, enum: PROPERTY_STATUS, default: "available", index: true },
    address: {
      city: { type: String, trim: true, maxlength: 60 },
      district: { type: String, trim: true, maxlength: 60 },
      street: { type: String, trim: true, maxlength: 160 },
    },
    rooms: { type: Number, min: 0, max: 50 },
    bathrooms: { type: Number, min: 0, max: 50 },
    areaM2: { type: Number, min: 0 },
    features: { type: [String], default: [] },
    images: { type: [imageSchema], default: [] },
    seller: { type: Schema.Types.ObjectId, ref: "Seller" },
    buyer: { type: Schema.Types.ObjectId, ref: "Buyer" },
  },
  { timestamps: true },
);

propertySchema.index({ owner: 1, createdAt: -1 });

export const Property = model("Property", propertySchema);
