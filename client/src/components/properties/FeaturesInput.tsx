import { useState } from "react";
import { Controller, useFormContext } from "react-hook-form";
import { Field } from "~/components/ui/Field";
import type { PropertyFormValues } from "~/schemas/property";

// Tag-style input: Enter or comma adds a feature, click a chip to remove it
export function FeaturesInput() {
  const { control } = useFormContext<PropertyFormValues>();
  const [draft, setDraft] = useState("");
  return (
    <Controller
      control={control}
      name="features"
      render={({ field }) => {
        const add = () => {
          const v = draft.trim();
          if (v && !field.value.includes(v) && field.value.length < 20) field.onChange([...field.value, v]);
          setDraft("");
        };
        return (
          <Field label="Features" hint="Balcony, parking, elevator... press Enter to add">
            <div className="tags">
              {field.value.map((f) => (
                <button type="button" className="tag" key={f} onClick={() => field.onChange(field.value.filter((x) => x !== f))}>
                  {f} <span aria-hidden>×</span>
                </button>
              ))}
              <input
                className="tag-input"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter" || e.key === ",") { e.preventDefault(); add(); } }}
                onBlur={add}
              />
            </div>
          </Field>
        );
      }}
    />
  );
}
