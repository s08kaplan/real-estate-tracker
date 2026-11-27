export const money = (value: number, currency = "TRY") =>
  new Intl.NumberFormat(undefined, { style: "currency", currency, maximumFractionDigits: 0 }).format(value);

export const shortDate = (iso: string) =>
  new Intl.DateTimeFormat(undefined, { day: "numeric", month: "short", year: "numeric" }).format(new Date(iso));

export const place = (a?: { city?: string; district?: string }) =>
  [a?.district, a?.city].filter(Boolean).join(", ") || "No location";
