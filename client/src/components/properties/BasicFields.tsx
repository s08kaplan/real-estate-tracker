import { useFormContext } from "react-hook-form";
import { Field } from "~/components/ui/Field";
import { Select } from "~/components/ui/Select";
import { CURRENCY_OPTIONS, LISTING_OPTIONS, PROPERTY_TYPE_OPTIONS, STATUS_OPTIONS } from "~/constants";
import type { PropertyFormValues } from "~/schemas/property";

export function BasicFields() {
  const { register, formState: { errors } } = useFormContext<PropertyFormValues>();
  return (
    <fieldset className="card stack">
      <legend>Listing</legend>
      <Field label="Title" error={errors.title?.message}>
        <input className="input" {...register("title")} />
      </Field>
      <Field label="Description" error={errors.description?.message}>
        <textarea className="input" rows={5} {...register("description")} />
      </Field>
      <div className="grid-3">
        <Field label="Fee" error={errors.fee?.message}>
          <input className="input" inputMode="decimal" {...register("fee")} />
        </Field>
        <Field label="Currency"><Select options={CURRENCY_OPTIONS} {...register("currency")} /></Field>
        <Field label="Listing"><Select options={LISTING_OPTIONS} {...register("listingType")} /></Field>
      </div>
      <div className="grid-3">
        <Field label="Type"><Select options={PROPERTY_TYPE_OPTIONS} {...register("propertyType")} /></Field>
        <Field label="Status"><Select options={STATUS_OPTIONS} {...register("status")} /></Field>
      </div>
    </fieldset>
  );
}
