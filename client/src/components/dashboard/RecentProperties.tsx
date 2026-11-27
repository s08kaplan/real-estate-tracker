import { Link } from "@tanstack/react-router";
import { StatusBadge } from "~/components/properties/StatusBadge";
import { money, place } from "~/lib/format";
import type { Property } from "~/types";

export function RecentProperties({ items }: { items: Property[] }) {
  if (!items.length) return <p className="muted">Nothing added yet.</p>;
  return (
    <ul className="recent">
      {items.map((p, i) => (
        <li key={p._id} style={{ ["--i" as string]: i }}>
          <Link to="/properties/$id" params={{ id: p._id }}>
            <strong>{p.title}</strong>
            <span className="muted">{place(p.address)}</span>
          </Link>
          <span>{money(p.fee, p.currency)}</span>
          <StatusBadge status={p.status} />
        </li>
      ))}
    </ul>
  );
}
