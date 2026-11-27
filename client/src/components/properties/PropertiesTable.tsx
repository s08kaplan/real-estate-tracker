import { useMemo } from "react";
import { Link } from "@tanstack/react-router";
import type { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "~/components/ui/DataTable";
import { Button } from "~/components/ui/Button";
import { assetUrl } from "~/lib/api";
import { money, place } from "~/lib/format";
import type { Property } from "~/types";
import { StatusBadge } from "./StatusBadge";

type Props = { data: Property[]; loading?: boolean; onDelete: (p: Property) => void };

export function PropertiesTable({ data, loading, onDelete }: Props) {
  const columns = useMemo<ColumnDef<Property>[]>(
    () => [
      {
        header: "Property",
        cell: ({ row: { original: p } }) => (
          <Link to="/properties/$id" params={{ id: p._id }} className="cell-property">
            {p.images[0] ? <img src={assetUrl(p.images[0].url)} alt="" loading="lazy" /> : <span className="thumb-empty" />}
            <span>
              <strong>{p.title}</strong>
              <small className="muted">{place(p.address)}</small>
            </span>
          </Link>
        ),
      },
      { header: "Fee", cell: ({ row: { original: p } }) => <b>{money(p.fee, p.currency)}{p.listingType === "rent" && <small> /mo</small>}</b> },
      { header: "Status", cell: ({ row: { original: p } }) => <StatusBadge status={p.status} /> },
      { header: "Seller", cell: ({ row: { original: p } }) => p.seller?.fullName ?? <span className="muted">None</span> },
      { header: "Buyer", cell: ({ row: { original: p } }) => p.buyer?.fullName ?? <span className="muted">None</span> },
      {
        header: "",
        id: "actions",
        cell: ({ row: { original: p } }) => (
          <div className="row-actions">
            <Link to="/properties/$id/edit" params={{ id: p._id }} className="btn btn-ghost">Edit</Link>
            <Button variant="ghost" onClick={() => onDelete(p)}>Delete</Button>
          </div>
        ),
      },
    ],
    [onDelete],
  );
  return <DataTable data={data} columns={columns} loading={loading} />;
}
