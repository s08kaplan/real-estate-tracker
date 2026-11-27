import { useFormContext } from "react-hook-form";
import { Field } from "~/components/ui/Field";
import type { PropertyFormValues } from "~/schemas/property";

export function LocationFields() {
  const { register } = useFormContext<PropertyFormValues>();
  return (
    <fieldset className="card stack">
      <legend>Location</legend>
      <div className="grid-2">
        <Field label="City"><input className="input" {...register("city")} /></Field>
        <Field label="District"><input className="input" {...register("district")} /></Field>
      </div>
      <Field label="Street"><input className="input" {...register("street")} /></Field>
    </fieldset>
  );
}
