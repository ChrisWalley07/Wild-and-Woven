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
}: Props) {
  const src = mediaSrc(asset, { width, height, crop: "fill" });
  const resolvedAlt = alt || asset?.alt || "[PLACEHOLDER] Image";
  const figureCaption = caption ?? asset?.caption;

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
      unoptimized={src.startsWith("data:")}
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
      unoptimized={src.startsWith("data:")}
    />
  );

  if (!figureCaption) return image;

  return (
    <figure className="space-y-2">
      <div className={cn(fill && "relative", fill && className)}>{image}</div>
      <figcaption className="text-sm text-olive">{figureCaption}</figcaption>
    </figure>
  );
}
