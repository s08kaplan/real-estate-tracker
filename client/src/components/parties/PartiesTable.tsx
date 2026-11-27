import { useMemo } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { Badge } from "~/components/ui/Badge";
import { Button } from "~/components/ui/Button";
import { DataTable } from "~/components/ui/DataTable";
import { CONTACT_TYPE_OPTIONS } from "~/constants";
import type { Party, PartyKind } from "~/types";

type Props = { kind: PartyKind; data: Party[]; loading?: boolean; onEdit: (p: Party) => void; onDelete: (p: Party) => void };

export function PartiesTable({ kind, data, loading, onEdit, onDelete }: Props) {
  const columns = useMemo<ColumnDef<Party>[]>(() => {
    const cols: ColumnDef<Party>[] = [
      {
        header: "Name",
        cell: ({ row: { original: p } }) => (
          <span className="stack-xs"><strong>{p.fullName}</strong>{p.companyName && <small className="muted">{p.companyName}</small>}</span>
        ),
      },
      {
        header: "Contact",
        cell: ({ row: { original: p } }) => {
          const c = p.contacts.find((x) => x.isPrimary) ?? p.contacts[0];
          if (!c) return null;
          const label = CONTACT_TYPE_OPTIONS.find((o) => o.value === c.type)?.label;
          return <span className="stack-xs"><span>{c.value}</span><small className="muted">{label}{p.contacts.length > 1 && ` +${p.contacts.length - 1} more`}</small></span>;
        },
      },
    ];
    if (kind === "buyers")
      cols.push({
        header: "Budget",
        cell: ({ row: { original: p } }) => (p.budgetMin != null || p.budgetMax != null ? `${p.budgetMin ?? 0} – ${p.budgetMax ?? "any"}` : <span className="muted">Not set</span>),
      });
    cols.push(
      { header: "Status", cell: ({ row: { original: p } }) => <Badge tone={p.status}>{p.status}</Badge> },
      {
        id: "actions",
        header: "",
        cell: ({ row: { original: p } }) => (
          <div className="row-actions">
            <Button variant="ghost" onClick={() => onEdit(p)}>Edit</Button>
            <Button variant="ghost" onClick={() => onDelete(p)}>Delete</Button>
          </div>
        ),
      },
    );
    return cols;
  }, [kind, onEdit, onDelete]);
  return <DataTable data={data} columns={columns} loading={loading} />;
}
