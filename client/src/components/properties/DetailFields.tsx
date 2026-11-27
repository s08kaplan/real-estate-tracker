import { useFormContext } from "react-hook-form";
import { Field } from "~/components/ui/Field";
import type { PropertyFormValues } from "~/schemas/property";
import { FeaturesInput } from "./FeaturesInput";

export function DetailFields() {
  const { register, formState: { errors } } = useFormContext<PropertyFormValues>();
  return (
    <fieldset className="card stack">
      <legend>Details</legend>
      <div className="grid-3">
        <Field label="Rooms" error={errors.rooms?.message}><input className="input" inputMode="numeric" {...register("rooms")} /></Field>
        <Field label="Bathrooms" error={errors.bathrooms?.message}><input className="input" inputMode="numeric" {...register("bathrooms")} /></Field>
        <Field label="Area (m²)" error={errors.areaM2?.message}><input className="input" inputMode="decimal" {...register("areaM2")} /></Field>
      </div>
      <FeaturesInput />
    </fieldset>
  );
}
