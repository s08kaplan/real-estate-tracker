export type PageMeta = { page: number; limit: number; total: number; totalPages: number };
export type Envelope<T> = { data: T; detail: string; meta?: PageMeta };

export type User = { _id: string; name: string; email: string; avatarUrl?: string; role: "admin" | "agent" };

export type ContactType = "phone" | "mobile" | "whatsapp" | "email" | "telegram" | "address" | "other";
export type Contact = { _id?: string; type: ContactType; value: string; label?: string; isPrimary: boolean };

export type PropertyStatus = "available" | "reserved" | "sold" | "rented";
export type PropertyImage = { _id: string; url: string; filename: string };
export type PartyRef = { _id: string; fullName: string; contacts?: Contact[] };

export type Property = {
  _id: string;
  title: string;
  description: string;
  fee: number;
  currency: "TRY" | "USD" | "EUR";
  listingType: "sale" | "rent";
  propertyType: string;
  status: PropertyStatus;
  address?: { city?: string; district?: string; street?: string };
  rooms?: number;
  bathrooms?: number;
  areaM2?: number;
  features: string[];
  images: PropertyImage[];
  seller?: PartyRef | null;
  buyer?: PartyRef | null;
  createdAt: string;
};

export type Party = {
  _id: string;
  fullName: string;
  kind: "individual" | "company";
  companyName?: string;
  contacts: Contact[];
  notes?: string;
  status: string;
  budgetMin?: number;
  budgetMax?: number;
  interestedIn?: string[];
  createdAt: string;
};
export type PartyKind = "buyers" | "sellers";

export type DashboardStats = {
  properties: number;
  statusCounts: Partial<Record<PropertyStatus, number>>;
  buyers: number;
  sellers: number;
  recent: Property[];
};
