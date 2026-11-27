import { useState } from "react";
import { assetUrl } from "~/lib/api";
import type { PropertyImage } from "~/types";

export function ImageGallery({ images }: { images: PropertyImage[] }) {
  const [index, setIndex] = useState(0);
  if (!images.length) return <div className="gallery-empty">No photos yet</div>;
  const current = images[Math.min(index, images.length - 1)];
  return (
    <div className="gallery">
      <img key={current._id} className="gallery-main" src={assetUrl(current.url)} alt="" />
      {images.length > 1 && (
        <div className="gallery-thumbs">
          {images.map((img, i) => (
            <button key={img._id} className={i === index ? "active" : ""} onClick={() => setIndex(i)} aria-label={`Photo ${i + 1}`}>
              <img src={assetUrl(img.url)} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
