import type { ContactType, PropertyStatus } from "~/types";

export const CONTACT_TYPE_OPTIONS: { value: ContactType; label: string }[] = [
  { value: "mobile", label: "Mobile" },
  { value: "phone", label: "Phone" },
  { value: "whatsapp", label: "WhatsApp" },
  { value: "email", label: "Email" },
  { value: "telegram", label: "Telegram" },
  { value: "address", label: "Address" },
  { value: "other", label: "Other" },
];

export const PROPERTY_TYPE_OPTIONS = [
  { value: "apartment", label: "Apartment" },
  { value: "house", label: "House" },
  { value: "villa", label: "Villa" },
  { value: "land", label: "Land" },
  { value: "office", label: "Office" },
  { value: "shop", label: "Shop" },
  { value: "other", label: "Other" },
];

export const STATUS_OPTIONS: { value: PropertyStatus; label: string }[] = [
  { value: "available", label: "Available" },
  { value: "reserved", label: "Reserved" },
  { value: "sold", label: "Sold" },
  { value: "rented", label: "Rented" },
];

export const LISTING_OPTIONS = [
  { value: "sale", label: "For sale" },
  { value: "rent", label: "For rent" },
];

export const CURRENCY_OPTIONS = ["TRY", "USD", "EUR"].map((c) => ({ value: c, label: c }));
export const MAX_IMAGES = 10;
export const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
