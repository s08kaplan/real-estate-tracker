import { useCallback, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "~/components/ui/Button";
import { ConfirmDialog } from "~/components/ui/ConfirmDialog";
import { EmptyState } from "~/components/ui/EmptyState";
import { PageHeader } from "~/components/ui/PageHeader";
import { Pagination } from "~/components/ui/Pagination";
import { SearchInput } from "~/components/ui/SearchInput";
import { Spinner } from "~/components/ui/Spinner";
import { useToast } from "~/components/ui/Toast";
import { partyListQuery, useDeleteParty } from "~/hooks/useParties";
import type { Party, PartyKind } from "~/types";
import { PartiesTable } from "./PartiesTable";
import { PartyFormModal } from "./PartyFormModal";

// Buyers and Sellers pages are the same screen with a different `kind`
export function PartiesPage({ kind }: { kind: PartyKind }) {
  const noun = kind === "buyers" ? "buyer" : "seller";
  const [page, setPage] = useState(1);
  const [q, setQ] = useState("");
  const [editing, setEditing] = useState<Party | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [deleting, setDeleting] = useState<Party | null>(null);
  const toast = useToast();

  const list = useQuery(partyListQuery(kind, { page, q }));
  const del = useDeleteParty(kind);
  const items = list.data?.data ?? [];

  const onEdit = useCallback((p: Party) => { setEditing(p); setFormOpen(true); }, []);
  const onDelete = useCallback((p: Party) => setDeleting(p), []);

  return (
    <>
      <PageHeader title={kind === "buyers" ? "Buyers" : "Sellers"} subtitle={`${list.data?.meta?.total ?? 0} in total`}
        action={<Button onClick={() => { setEditing(null); setFormOpen(true); }}>Add {noun}</Button>} />
      <div className="filters"><SearchInput value={q} onChange={(v) => { setQ(v); setPage(1); }} placeholder="Search name or contact" /></div>
      {list.isPending ? <div className="center"><Spinner /></div> : items.length === 0 ? (
        <EmptyState title={`No ${kind} yet`} text={`Add your first ${noun} to start linking them to properties.`} />
      ) : (
        <PartiesTable kind={kind} data={items} loading={list.isFetching} onEdit={onEdit} onDelete={onDelete} />
      )}
      <Pagination meta={list.data?.meta} onPage={setPage} />
      <PartyFormModal kind={kind} open={formOpen} party={editing} onClose={() => setFormOpen(false)} />
      <ConfirmDialog open={!!deleting} title={`Delete ${noun}?`} text={`${deleting?.fullName ?? ""} will be removed. This cannot be undone.`} confirmLabel="Delete"
        loading={del.isPending} onClose={() => setDeleting(null)}
        onConfirm={() => deleting && del.mutate(deleting._id, {
          onSuccess: ({ detail }) => { toast(detail); setDeleting(null); },
          onError: (e) => { toast(e.message, "error"); setDeleting(null); },
        })} />
    </>
  );
}
