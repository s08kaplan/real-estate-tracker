import { useFieldArray, useFormContext } from "react-hook-form";
import { Button } from "~/components/ui/Button";
import { emptyContact } from "~/schemas/contact";
import type { PartyFormValues } from "~/schemas/party";
import { ContactRow } from "./ContactRow";

export function ContactsEditor() {
  const { control, setValue, getValues, formState: { errors } } = useFormContext<PartyFormValues>();
  const { fields, append, remove } = useFieldArray({ control, name: "contacts" });

  // only one contact can be primary
  const makePrimary = (idx: number) =>
    getValues("contacts").forEach((_, i) => setValue(`contacts.${i}.isPrimary`, i === idx, { shouldDirty: true }));

  return (
    <div className="stack-sm">
      <span className="field-label">Contact options</span>
      {fields.map((f, i) => (
        <ContactRow key={f.id} index={i} onMakePrimary={() => makePrimary(i)} onRemove={fields.length > 1 ? () => remove(i) : undefined} />
      ))}
      {errors.contacts?.message && <span className="field-error" role="alert">{errors.contacts.message}</span>}
      <Button type="button" variant="ghost" onClick={() => append({ ...emptyContact })}>Add contact option</Button>
    </div>
  );
}
