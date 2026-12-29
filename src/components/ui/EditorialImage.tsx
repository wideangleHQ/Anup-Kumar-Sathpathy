import Image from "next/image";
import type { ImageAsset } from "@/content/types";

interface EditorialImageProps {
  image: ImageAsset;
  sizes: string;
  /** Tailwind aspect-ratio class; docs/design.md §10 lists the approved ratios */
  ratio: string;
  /** Load immediately, for the image above the fold */
  preload?: boolean;
}

export function EditorialImage({ image, sizes, ratio, preload = false }: EditorialImageProps) {
  return (
    <div className={`relative overflow-hidden bg-surface-light ${ratio}`}>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        preload={preload}
        className="object-cover"
        style={{ objectPosition: image.position }}
      />
    </div>
  );
}
