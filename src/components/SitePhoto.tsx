import { srcSet, type Photo } from "@/lib/images";

type Props = {
  photo: Photo;
  sizes: string;
  priority?: boolean;
  className?: string;
};

export function SitePhoto({ photo, sizes, priority = false, className }: Props) {
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={srcSet(photo, "avif")} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet(photo, "webp")} sizes={sizes} />
      <img
        src={photo.fallback}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        sizes={sizes}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : "low"}
      />
    </picture>
  );
}
