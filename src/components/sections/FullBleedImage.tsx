import { cn } from "@/lib/utils/cn";
import { Breakout } from "@/components/layout/Breakout";
import { MediaImage } from "@/components/media/MediaImage";
import { RevealImage } from "@/components/motion/RevealImage";
import { ImageCaption } from "@/components/sections/ImageCaption";
import type { MediaAsset } from "@/lib/types/cms";

type Props = {
  asset: MediaAsset | null | undefined;
  alt?: string;
  caption?: string | null;
  credit?: string | null;
  priority?: boolean;
  aspect?: "cinema" | "landscape" | "portrait" | "square" | "auto";
  breakout?: boolean;
  className?: string;
  sizes?: string;
};

const aspects: Record<NonNullable<Props["aspect"]>, string> = {
  cinema: "aspect-[21/9]",
  landscape: "aspect-[16/10]",
  portrait: "aspect-[3/4]",
  square: "aspect-square",
  auto: "",
};

/** Edge-to-edge (or wide) photography plane — no card frame. */
export function FullBleedImage({
  asset,
  alt,
  caption,
  credit,
  priority,
  aspect = "landscape",
  breakout = true,
  className,
  sizes = "100vw",
}: Props) {
  const media = (
    <RevealImage className={cn("relative overflow-hidden", aspects[aspect], className)}>
      <MediaImage
        asset={asset}
        alt={alt}
        fill={aspect !== "auto"}
        priority={priority}
        sizes={sizes}
        className={aspect === "auto" ? "w-full h-auto" : "object-cover"}
        width={aspect === "auto" ? asset?.width ?? 2400 : undefined}
        height={aspect === "auto" ? asset?.height ?? 1600 : undefined}
      />
    </RevealImage>
  );

  return (
    <figure className="w-full">
      {breakout ? <Breakout>{media}</Breakout> : media}
      <div className={breakout ? "px-[var(--spacing-gutter)]" : undefined}>
        <ImageCaption caption={caption ?? asset?.caption} credit={credit} />
      </div>
    </figure>
  );
}
