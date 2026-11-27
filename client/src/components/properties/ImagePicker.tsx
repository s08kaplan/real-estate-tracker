import { useRef, useState } from "react";
import { assetUrl } from "~/lib/api";
import type { ImageDraftController } from "./useImageDraft";

export function ImagePicker({ ctrl }: { ctrl: ImageDraftController }) {
  const input = useRef<HTMLInputElement>(null);
  const [over, setOver] = useState(false);

  return (
    <div className="stack-sm">
      <div
        className={`dropzone ${over ? "over" : ""}`}
        onClick={() => input.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setOver(true); }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); ctrl.add(e.dataTransfer.files); }}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && input.current?.click()}
      >
        Drop photos here or click to choose (JPG, PNG, WebP, 5 MB each)
        <input ref={input} type="file" accept="image/jpeg,image/png,image/webp" multiple hidden
          onChange={(e) => { if (e.target.files) ctrl.add(e.target.files); e.target.value = ""; }} />
      </div>
      {ctrl.error && <p className="field-error" role="alert">{ctrl.error}</p>}
      <div className="previews">
        {ctrl.existing.map((img) => (
          <figure key={img._id} className="preview">
            <img src={assetUrl(img.url)} alt="" />
            <button type="button" aria-label="Remove photo" onClick={() => ctrl.removeExisting(img._id)}>×</button>
          </figure>
        ))}
        {ctrl.previews.map((src, i) => (
          <figure key={src} className="preview">
            <img src={src} alt="" />
            <button type="button" aria-label="Remove photo" onClick={() => ctrl.removeNew(i)}>×</button>
          </figure>
        ))}
      </div>
    </div>
  );
}
