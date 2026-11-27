import { useQuery } from "@tanstack/react-query";
import { Link, createFileRoute } from "@tanstack/react-router";
import { PropertyDetails } from "~/components/properties/PropertyDetails";
import { PageHeader } from "~/components/ui/PageHeader";
import { Spinner } from "~/components/ui/Spinner";
import { propertyQuery } from "~/hooks/useProperties";

export const Route = createFileRoute("/_app/properties/$id/")({ component: PropertyPage });

function PropertyPage() {
  const { id } = Route.useParams();
  const { data, isPending, error } = useQuery(propertyQuery(id));
  if (isPending) return <div className="center"><Spinner /></div>;
  if (error || !data) return <p className="form-error">{error?.message ?? "Property not found"}</p>;
  return (
    <>
      <PageHeader title="Property" action={<Link to="/properties/$id/edit" params={{ id }} className="btn btn-primary">Edit</Link>} />
      <PropertyDetails p={data} />
    </>
  );
}
