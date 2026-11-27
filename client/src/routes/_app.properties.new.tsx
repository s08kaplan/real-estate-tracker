import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { PropertyForm } from "~/components/properties/PropertyForm";
import { PageHeader } from "~/components/ui/PageHeader";
import { useToast } from "~/components/ui/Toast";
import { useCreateProperty } from "~/hooks/useProperties";

export const Route = createFileRoute("/_app/properties/new")({ component: NewProperty });

function NewProperty() {
  const create = useCreateProperty();
  const navigate = useNavigate();
  const toast = useToast();
  return (
    <>
      <PageHeader title="Add property" />
      <PropertyForm submitting={create.isPending} error={create.error?.message}
        onSubmit={(v) => create.mutate(v, { onSuccess: ({ data, detail }) => { toast(detail); navigate({ to: "/properties/$id", params: { id: data._id } }); } })} />
    </>
  );
}
