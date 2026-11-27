import { useFormContext } from "react-hook-form";
import { Select } from "~/components/ui/Select";
import { CONTACT_TYPE_OPTIONS } from "~/constants";
import type { PartyFormValues } from "~/schemas/party";

type Props = { index: number; onRemove?: () => void; onMakePrimary: () => void };

export function ContactRow({ index, onRemove, onMakePrimary }: Props) {
  const { register, watch, formState: { errors } } = useFormContext<PartyFormValues>();
  const err = errors.contacts?.[index]?.value?.message;
  return (
    <div className="contact-row">
      <Select aria-label="Contact type" options={CONTACT_TYPE_OPTIONS} {...register(`contacts.${index}.type`)} />
      <div className="contact-value">
        <input className="input" aria-label="Contact value" placeholder="Number, email or address" {...register(`contacts.${index}.value`)} />
        {err && <span key={err} className="field-error" role="alert">{err}</span>}
      </div>
      <input className="input" aria-label="Label" placeholder="Label (work, home)" {...register(`contacts.${index}.label`)} />
      <label className="primary-toggle">
        <input type="radio" name="primary-contact" checked={!!watch(`contacts.${index}.isPrimary`)} onChange={onMakePrimary} />
        Primary
      </label>
      {onRemove && <button type="button" className="icon-btn" onClick={onRemove} aria-label="Remove contact">×</button>}
    </div>
  );
}
