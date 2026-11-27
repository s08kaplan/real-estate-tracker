import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link, createFileRoute } from "@tanstack/react-router";
import { PropertiesTable } from "~/components/properties/PropertiesTable";
import { PropertyFilters } from "~/components/properties/PropertyFilters";
import { ConfirmDialog } from "~/components/ui/ConfirmDialog";
import { EmptyState } from "~/components/ui/EmptyState";
import { PageHeader } from "~/components/ui/PageHeader";
import { Pagination } from "~/components/ui/Pagination";
import { Spinner } from "~/components/ui/Spinner";
import { useToast } from "~/components/ui/Toast";
import { propertyListQuery, useDeleteProperty } from "~/hooks/useProperties";
import { propertySearchSchema, type PropertySearch } from "~/schemas/property";
import type { Property } from "~/types";

export const Route = createFileRoute("/_app/properties/")({
  // kept optional so <Link to="/properties"> needs no search params; defaults are filled in below
  validateSearch: (s): Partial<PropertySearch> => propertySearchSchema.parse(s),
  component: PropertiesPage,
});

function PropertiesPage() {
  const search = propertySearchSchema.parse(Route.useSearch());
  const navigate = Route.useNavigate();
  const toast = useToast();
  const [deleting, setDeleting] = useState<Property | null>(null);

  const list = useQuery(propertyListQuery(search));
  const del = useDeleteProperty();
  const items = list.data?.data ?? [];
  const patch = (p: Partial<PropertySearch>) => navigate({ search: (prev) => ({ ...prev, ...p }) });

  return (
    <>
      <PageHeader title="Properties" subtitle={`${list.data?.meta?.total ?? 0} listings`} action={<Link to="/properties/new" className="btn btn-primary">Add property</Link>} />
      <PropertyFilters search={search} onChange={patch} />
      {list.isPending ? <div className="center"><Spinner /></div> : items.length === 0 ? (
        <EmptyState title="No properties found" text="Adjust the filters, or add a new listing." action={<Link to="/properties/new" className="btn btn-primary">Add property</Link>} />
      ) : (
        <PropertiesTable data={items} loading={list.isFetching} onDelete={setDeleting} />
      )}
      <Pagination meta={list.data?.meta} onPage={(page) => patch({ page })} />
      <ConfirmDialog open={!!deleting} title="Delete property?" text={`"${deleting?.title ?? ""}" and its photos will be removed.`} confirmLabel="Delete"
        loading={del.isPending} onClose={() => setDeleting(null)}
        onConfirm={() => deleting && del.mutate(deleting._id, {
          onSuccess: ({ detail }) => { toast(detail); setDeleting(null); },
          onError: (e) => { toast(e.message, "error"); setDeleting(null); },
        })} />
    </>
  );
}
