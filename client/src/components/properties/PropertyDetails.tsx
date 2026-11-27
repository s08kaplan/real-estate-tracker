import { PartyCard } from "~/components/parties/PartyCard";
import { money, place, shortDate } from "~/lib/format";
import type { Property } from "~/types";
import { ImageGallery } from "./ImageGallery";
import { StatusBadge } from "./StatusBadge";

export function PropertyDetails({ p }: { p: Property }) {
  const facts = [
    p.rooms != null && `${p.rooms} rooms`,
    p.bathrooms != null && `${p.bathrooms} baths`,
    p.areaM2 != null && `${p.areaM2} m²`,
    p.propertyType,
  ].filter(Boolean);
  return (
    <div className="detail">
      <ImageGallery images={p.images} />
      <div className="stack-lg">
        <section className="card stack-sm">
          <div className="detail-head">
            <h2>{p.title}</h2>
            <StatusBadge status={p.status} />
          </div>
          <p className="price">{money(p.fee, p.currency)}{p.listingType === "rent" && <small> per month</small>}</p>
          <p className="muted">{place(p.address)}{p.address?.street && `, ${p.address.street}`}</p>
          <p className="facts">{facts.join(" · ")}</p>
          {p.description && <p className="description">{p.description}</p>}
          {p.features.length > 0 && <div className="tags">{p.features.map((f) => <span className="tag static" key={f}>{f}</span>)}</div>}
          <small className="muted">Added {shortDate(p.createdAt)}</small>
        </section>
        <PartyCard title="Seller" party={p.seller} />
        <PartyCard title="Buyer" party={p.buyer} />
      </div>
    </div>
  );
}
