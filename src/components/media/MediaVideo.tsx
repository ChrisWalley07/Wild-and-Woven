import { mediaSrc } from "@/lib/cloudinary/url";
import type { MediaAsset } from "@/lib/types/cms";
import { cn } from "@/lib/utils/cn";

type Props = {
  asset: MediaAsset | null | undefined;
  className?: string;
  posterAsset?: MediaAsset | null;
  autoPlay?: boolean;
  muted?: boolean;
  loop?: boolean;
  controls?: boolean;
  /** Keep default 16:9 shell; set false for full-bleed heroes. */
  framed?: boolean;
};

/** Cinematic video shell — Cloudinary delivery when configured; placeholder otherwise. */
export function MediaVideo({
  asset,
  className,
  posterAsset,
  autoPlay = true,
  muted = true,
  loop = true,
  controls = false,
  framed = true,
}: Props) {
  const src =
    asset?.resourceType === "video"
      ? mediaSrc(asset, { quality: "auto", format: "auto" })
      : null;
  const poster = posterAsset
    ? mediaSrc(posterAsset, { width: 1920, height: 1080, crop: "fill" })
    : undefined;

  if (!src || src.startsWith("data:")) {
    return (
      <div
        className={cn(
          "relative bg-charcoal text-ivory/80 flex items-center justify-center",
          framed && "aspect-video",
          className,
        )}
        role="img"
        aria-label="[PLACEHOLDER] Video"
      >
        <div className="text-center px-6">
          <p className="type-label mb-2 text-olive">Film</p>
          <p className="font-serif text-2xl">[PLACEHOLDER] Video</p>
          <p className="mt-2 text-sm text-ivory/60">
            Upload via Cloudinary and attach in CMS
          </p>
        </div>
      </div>
    );
  }

  return (
    <video
      className={cn(
        "w-full object-cover bg-charcoal",
        framed && "aspect-video",
        className,
      )}
      src={src}
      poster={poster ?? undefined}
      autoPlay={autoPlay}
      muted={muted}
      loop={loop}
      controls={controls}
      playsInline
    />
  );
}
