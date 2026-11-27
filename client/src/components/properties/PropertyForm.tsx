import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "@tanstack/react-router";
import { Button } from "~/components/ui/Button";
import type { ImageDraft } from "~/hooks/useProperties";
import { propertyDefaults, propertyFormSchema, toPropertyPayload, type PropertyFormValues } from "~/schemas/property";
import type { Property } from "~/types";
import { BasicFields } from "./BasicFields";
import { DetailFields } from "./DetailFields";
import { ImagePicker } from "./ImagePicker";
import { LocationFields } from "./LocationFields";
import { PartyLinks } from "./PartyLinks";
import { useImageDraft } from "./useImageDraft";

type Props = {
  property?: Property;
  submitting?: boolean;
  error?: string;
  onSubmit: (v: { payload: ReturnType<typeof toPropertyPayload>; images: ImageDraft }) => void;
};

export function PropertyForm({ property, submitting, error, onSubmit }: Props) {
  const methods = useForm<PropertyFormValues>({ resolver: zodResolver(propertyFormSchema), defaultValues: propertyDefaults(property) });
  const images = useImageDraft(property?.images);

  return (
    <FormProvider {...methods}>
      <form className="stack-lg" noValidate onSubmit={methods.handleSubmit((v) => onSubmit({ payload: toPropertyPayload(v), images: images.draft }))}>
        <BasicFields />
        <LocationFields />
        <DetailFields />
        <fieldset className="card stack">
          <legend>Photos</legend>
          <ImagePicker ctrl={images} />
        </fieldset>
        <PartyLinks />
        {error && <p className="form-error" role="alert">{error}</p>}
        <div className="form-actions">
          <Link to="/properties" className="btn btn-ghost">Cancel</Link>
          <Button type="submit" loading={submitting}>{property ? "Save changes" : "Add property"}</Button>
        </div>
      </form>
    </FormProvider>
  );
}
