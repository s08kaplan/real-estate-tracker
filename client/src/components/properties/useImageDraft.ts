import { useEffect, useMemo, useState } from "react";
import { MAX_IMAGES, MAX_IMAGE_BYTES } from "~/constants";
import type { ImageDraft } from "~/hooks/useProperties";
import type { PropertyImage } from "~/types";

const ALLOWED = ["image/jpeg", "image/png", "image/webp"];

// Image state lives outside react-hook-form: Files aren't form values, and existing vs new need different handling.
export function useImageDraft(initial: PropertyImage[] = []) {
  const [existing, setExisting] = useState(initial);
  const [files, setFiles] = useState<File[]>([]);
  const [error, setError] = useState("");

  const previews = useMemo(() => files.map((f) => URL.createObjectURL(f)), [files]);
  useEffect(() => () => previews.forEach(URL.revokeObjectURL), [previews]);

  function add(list: FileList | File[]) {
    const incoming = Array.from(list);
    const bad = incoming.find((f) => !ALLOWED.includes(f.type) || f.size > MAX_IMAGE_BYTES);
    if (bad) return setError("Use JPG, PNG or WebP images under 5 MB.");
    if (existing.length + files.length + incoming.length > MAX_IMAGES) return setError(`Up to ${MAX_IMAGES} photos per property.`);
    setError("");
    setFiles((f) => [...f, ...incoming]);
  }

  const draft: ImageDraft = { files, keepImageIds: existing.map((i) => i._id) };
  return {
    existing, files, previews, error, draft, add,
    removeExisting: (id: string) => setExisting((e) => e.filter((i) => i._id !== id)),
    removeNew: (i: number) => setFiles((f) => f.filter((_, idx) => idx !== i)),
  };
}
export type ImageDraftController = ReturnType<typeof useImageDraft>;
