import { cn } from "@/lib/utils/cn";
import { MediaImage } from "@/components/media/MediaImage";
import { RevealImage } from "@/components/motion/RevealImage";
import { ImageCaption } from "@/components/sections/ImageCaption";
import type { MediaAsset } from "@/lib/types/cms";

export type GalleryItem = {
  id: string;
  asset: MediaAsset;
  caption?: string | null;
  alt?: string | null;
};

type Props = {
  items: GalleryItem[];
  layout?: "symmetric" | "asymmetric";
  className?: string;
};

/** Editorial image gallery — photography first, no card chrome. */
export function ImageGallery({
  items,
  layout = "asymmetric",
  className,
}: Props) {
  if (!items.length) return null;

  return (
    <div
      className={cn(
        "grid-gallery",
        layout === "asymmetric" && "grid-gallery-asymmetric",
        className,
      )}
    >
      {items.map((item, index) => {
        const tall = layout === "asymmetric" && index === 0;
        return (
          <RevealImage key={item.id} delay={Math.min(index * 0.06, 0.24)}>
            <figure className="min-w-0">
              <div
                className={cn(
                  "relative overflow-hidden",
                  tall ? "aspect-[3/4] lg:h-full lg:min-h-[32rem]" : "aspect-[4/5] sm:aspect-[3/4]",
                )}
              >
                <MediaImage
                  asset={item.asset}
                  alt={item.alt ?? undefined}
                  fill
                  sizes={
                    tall
                      ? "(max-width:1024px) 100vw, 45vw"
                      : "(max-width:640px) 100vw, (max-width:1024px) 50vw, 28vw"
                  }
                  className="object-cover hover-fade transition-opacity duration-500"
                />
              </div>
              <ImageCaption caption={item.caption ?? item.asset.caption} />
            </figure>
          </RevealImage>
        );
      })}
    </div>
  );
}
