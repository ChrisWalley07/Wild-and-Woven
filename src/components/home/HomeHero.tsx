"use client";

import { useReducedMotion } from "framer-motion";
import { MediaImage } from "@/components/media/MediaImage";
import { SmartBackgroundMedia } from "@/components/media/SmartBackgroundMedia";
import { FadeIn } from "@/components/motion/FadeIn";
import { Button } from "@/components/ui/Button";
import type { HomeHeroContent } from "@/lib/types/homepage";
import type { MediaAsset } from "@/lib/types/cms";
import { cn } from "@/lib/utils/cn";

type Props = {
  content: HomeHeroContent;
  brandLine?: string;
  video: MediaAsset | null;
  poster: MediaAsset | null;
  fallback: MediaAsset | null;
};

/**
 * Split editorial hero — left type plane / right tall media (reference composition).
 */
export function HomeHero({
  content,
  brandLine,
  video,
  poster,
  fallback,
}: Props) {
  const reduce = useReducedMotion();
  const media = video || poster || fallback;

  return (
    <section
      data-tone="charcoal"
      className="relative isolate min-h-[100svh] bg-olive-deep text-sand overflow-hidden"
      aria-label="Homepage hero"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-[5] h-28 bg-gradient-to-b from-olive-deep/75 to-transparent"
        aria-hidden
      />
      <div className="grid min-h-[100svh] lg:grid-cols-2">
        <div className="relative order-2 lg:order-1 flex flex-col justify-center px-[var(--spacing-gutter)] py-24 lg:py-28 bg-olive-deep">
          <span
            className="type-ghost-mark absolute -bottom-6 right-4 text-ink hidden md:block"
            aria-hidden
          >
            W
          </span>
          <FadeIn className="relative z-10 max-w-lg mx-auto lg:mx-0 text-center lg:text-left px-2 lg:px-0">
            <h1 className="type-hero text-gold mb-5 text-balance !text-[clamp(2.25rem,1.1rem+4.5vw,5.25rem)]">
              {content.headline}
            </h1>
            {brandLine && brandLine !== content.headline ? (
              <p className="type-accent text-gold mb-8">{brandLine}</p>
            ) : null}
            <p className="type-nav tracking-[0.05em] text-gold mb-10 max-w-sm mx-auto lg:mx-0">
              {content.supportingText}
            </p>
            <Button href={content.enquireHref} variant="primary">
              {content.enquireLabel}
            </Button>
          </FadeIn>
        </div>

        <div className="relative order-1 lg:order-2 min-h-[42svh] sm:min-h-[50svh] lg:min-h-full bg-ink">
          {video ? (
            <SmartBackgroundMedia
              video={video}
              poster={poster}
              fallback={fallback}
              priority
            />
          ) : (
            <MediaImage
              asset={media}
              alt={media?.alt || content.headline}
              fill
              priority
              sizes="(max-width:1024px) 100vw, 50vw"
              className={cn(
                "object-cover",
                !reduce && "transition-transform duration-[1.2s]",
              )}
            />
          )}
          <div
            className="absolute inset-0 bg-gradient-to-t from-olive-deep/40 via-transparent to-olive-deep/20 lg:bg-gradient-to-r lg:from-olive-deep/25 lg:via-transparent"
            aria-hidden
          />
        </div>
      </div>

      <a
        href="#introduction"
        className="absolute bottom-5 left-[var(--spacing-gutter)] z-10 type-label text-gold hover:text-sand transition-colors"
      >
        {content.scrollLabel}
      </a>
    </section>
  );
}
