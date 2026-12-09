import Image from "next/image";
import { mediaSrc } from "@/lib/cloudinary/url";
import type { MediaAsset } from "@/lib/types/cms";
import { cn } from "@/lib/utils/cn";

type Props = {
  asset: MediaAsset | null | undefined;
  alt?: string;
  width?: number;
  height?: number;
  fill?: boolean;
  priority?: boolean;
  className?: string;
  sizes?: string;
  caption?: string | null;
  /** When false, never render figcaption (fill parents own captions). */
  showCaption?: boolean;
};

export function MediaImage({
  asset,
  alt,
  width = 1600,
  height = 1000,
  fill,
  priority,
  className,
  sizes,
  caption,
  showCaption,
}: Props) {
  const src = mediaSrc(asset, { width, height, crop: "fill" });
  const resolvedAlt = alt || asset?.alt || "[PLACEHOLDER] Image";
  const shouldCaption = showCaption ?? !fill;
  const figureCaption = shouldCaption ? (caption ?? asset?.caption) : null;

  if (!src) {
    return (
      <div
        className={cn(
          "bg-stone text-olive flex items-center justify-center text-sm",
          fill ? "absolute inset-0" : "",
          className,
        )}
        style={fill ? undefined : { aspectRatio: `${width} / ${height}` }}
        role="img"
        aria-label={resolvedAlt}
      >
        [PLACEHOLDER] No media
      </div>
    );
  }

  const image = fill ? (
    <Image
      src={src}
      alt={resolvedAlt}
      fill
      priority={priority}
      sizes={sizes ?? "100vw"}
      className={cn("object-cover", className)}
      unoptimized={
        src.startsWith("data:") ||
        src.startsWith("http://") ||
        src.startsWith("https://")
      }
    />
  ) : (
    <Image
      src={src}
      alt={resolvedAlt}
      width={width}
      height={height}
      priority={priority}
      sizes={sizes}
      className={cn("h-auto w-full object-cover", className)}
      unoptimized={
        src.startsWith("data:") ||
        src.startsWith("http://") ||
        src.startsWith("https://")
      }
    />
  );

  if (!figureCaption || fill) return image;

  return (
    <figure className="space-y-2">
      {image}
      <figcaption className="type-caption">{figureCaption}</figcaption>
    </figure>
  );
}
