import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "~/components/ui/Button";
import { Field } from "~/components/ui/Field";
import { Select } from "~/components/ui/Select";
import { partyDefaults, partyFormSchema, toPartyPayload, type PartyFormValues } from "~/schemas/party";
import type { Party, PartyKind } from "~/types";
import { ContactsEditor } from "./ContactsEditor";

const STATUS = {
  buyers: [{ value: "lead", label: "Lead" }, { value: "active", label: "Active" }, { value: "closed", label: "Closed" }],
  sellers: [{ value: "active", label: "Active" }, { value: "inactive", label: "Inactive" }],
};

type Props = { kind: PartyKind; party?: Party | null; submitting?: boolean; error?: string; onSubmit: (payload: unknown) => void; onCancel: () => void };

export function PartyForm({ kind, party, submitting, error, onSubmit, onCancel }: Props) {
  const methods = useForm<PartyFormValues>({ resolver: zodResolver(partyFormSchema), defaultValues: partyDefaults(party, kind) });
  const { register, watch, formState: { errors } } = methods;

  return (
    <FormProvider {...methods}>
      <form className="stack" noValidate onSubmit={methods.handleSubmit((v) => onSubmit(toPartyPayload(v, kind)))}>
        <div className="grid-2">
          <Field label="Full name" error={errors.fullName?.message}><input className="input" {...register("fullName")} /></Field>
          <Field label="Type">
            <Select options={[{ value: "individual", label: "Individual" }, { value: "company", label: "Company" }]} {...register("kind")} />
          </Field>
        </div>
        {watch("kind") === "company" && <Field label="Company name"><input className="input" {...register("companyName")} /></Field>}
        <ContactsEditor />
        {kind === "buyers" && (
          <>
            <div className="grid-2">
              <Field label="Budget from" error={errors.budgetMin?.message}><input className="input" inputMode="decimal" {...register("budgetMin")} /></Field>
              <Field label="Budget to" error={errors.budgetMax?.message}><input className="input" inputMode="decimal" {...register("budgetMax")} /></Field>
            </div>
            <Field label="Looking for" hint="Comma separated, e.g. 2+1, Kadıköy, balcony"><input className="input" {...register("interestedIn")} /></Field>
          </>
        )}
        <Field label="Status"><Select options={STATUS[kind]} {...register("status")} /></Field>
        <Field label="Notes"><textarea className="input" rows={3} {...register("notes")} /></Field>
        {error && <p className="form-error" role="alert">{error}</p>}
        <div className="form-actions">
          <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button>
          <Button type="submit" loading={submitting}>{party ? "Save changes" : `Add ${kind === "buyers" ? "buyer" : "seller"}`}</Button>
        </div>
      </form>
    </FormProvider>
  );
}
