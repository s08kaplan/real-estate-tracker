import { useQuery } from "@tanstack/react-query";
import { useFormContext } from "react-hook-form";
import { Field } from "~/components/ui/Field";
import { Select } from "~/components/ui/Select";
import { partyListQuery } from "~/hooks/useParties";
import type { PropertyFormValues } from "~/schemas/property";

export function PartyLinks() {
  const { register } = useFormContext<PropertyFormValues>();
  const sellers = useQuery(partyListQuery("sellers", { limit: 50 }));
  const buyers = useQuery(partyListQuery("buyers", { limit: 50 }));
  const toOptions = (items?: { _id: string; fullName: string }[]) => (items ?? []).map((i) => ({ value: i._id, label: i.fullName }));
  return (
    <fieldset className="card stack">
      <legend>People</legend>
      <div className="grid-2">
        <Field label="Seller"><Select placeholder="No seller" options={toOptions(sellers.data?.data)} {...register("seller")} /></Field>
        <Field label="Buyer"><Select placeholder="No buyer yet" options={toOptions(buyers.data?.data)} {...register("buyer")} /></Field>
      </div>
    </fieldset>
  );
}
