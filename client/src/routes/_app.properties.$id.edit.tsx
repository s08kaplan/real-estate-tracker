import { useQuery } from "@tanstack/react-query";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { PropertyForm } from "~/components/properties/PropertyForm";
import { PageHeader } from "~/components/ui/PageHeader";
import { Spinner } from "~/components/ui/Spinner";
import { useToast } from "~/components/ui/Toast";
import { propertyQuery, useUpdateProperty } from "~/hooks/useProperties";

export const Route = createFileRoute("/_app/properties/$id/edit")({ component: EditProperty });

function EditProperty() {
  const { id } = Route.useParams();
  const { data, isPending } = useQuery(propertyQuery(id));
  const update = useUpdateProperty(id);
  const navigate = useNavigate();
  const toast = useToast();
  if (isPending || !data) return <div className="center"><Spinner /></div>;
  return (
    <>
      <PageHeader title="Edit property" />
      <PropertyForm property={data} submitting={update.isPending} error={update.error?.message}
        onSubmit={(v) => update.mutate(v, { onSuccess: ({ detail }) => { toast(detail); navigate({ to: "/properties/$id", params: { id } }); } })} />
    </>
  );
}
