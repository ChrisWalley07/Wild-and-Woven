"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { MediaImage } from "@/components/media/MediaImage";
import { FadeIn } from "@/components/motion/FadeIn";
import { RevealImage } from "@/components/motion/RevealImage";
import { BodyText, Label } from "@/components/typography/Type";
import { storyCoverAsset } from "@/lib/cloudinary/url";
import {
  filterWeddingStories,
  PORTFOLIO_FILTERS,
  type PortfolioFilter,
} from "@/lib/portfolio/filters";
import { cn } from "@/lib/utils/cn";
import type { WeddingStory } from "@/lib/types/cms";

type Props = {
  heading: string;
  lede: string;
  stories: WeddingStory[];
};

/**
 * Gallery-style portfolio — charcoal hero, equal portrait grid, caps captions.
 */
export function WorkPortfolio({ heading, lede, stories }: Props) {
  const [filter, setFilter] = useState<PortfolioFilter>("all");
  const reduce = useReducedMotion();
  const visible = useMemo(
    () => filterWeddingStories(stories, filter),
    [stories, filter],
  );
  const featured = visible[0];
  const grid = visible.slice(featured ? 0 : 0);

  return (
    <>
      <header
        data-tone="charcoal"
        className="relative min-h-[70svh] md:min-h-[85svh] bg-olive-deep text-sand flex items-center overflow-hidden"
      >
        <div
          className="pointer-events-none absolute inset-x-0 top-0 z-[5] h-28 bg-gradient-to-b from-olive-deep/80 to-transparent"
          aria-hidden
        />
        <span
          className="type-ghost-mark absolute right-[8%] bottom-[10%] text-ink"
          aria-hidden
        >
          W
        </span>
        <Container className="relative z-10 py-28 text-center">
          <FadeIn>
            <p className="type-label text-gold mb-6 !text-gold">The Work</p>
            <h1 className="type-hero text-gold mb-5 !text-[clamp(2.5rem,1.2rem+5vw,5.25rem)]">
              {heading}
            </h1>
            <p className="type-accent text-gold mb-8 max-w-lg mx-auto">
              {lede}
            </p>
            <p className="type-nav tracking-[0.05em] text-gold max-w-sm mx-auto !text-gold">
              Wedding photography &amp; film · South Africa &amp; beyond
            </p>
          </FadeIn>
        </Container>
      </header>

      <div className="border-y border-ink/10 bg-sand">
        <Container>
          <div
            role="toolbar"
            aria-label="Filter weddings"
            className="flex flex-wrap justify-center gap-x-6 gap-y-3 py-4"
          >
            {PORTFOLIO_FILTERS.map((item) => {
              const active = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(item.id)}
                  className={cn(
                    "type-nav pb-1 border-b transition-colors duration-500",
                    active
                      ? "text-charcoal border-charcoal"
                      : "text-olive-ink border-transparent hover:text-charcoal",
                  )}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </Container>
      </div>

      {featured ? (
        <section
          data-tone="charcoal"
          className="bg-olive-deep text-sand py-16 md:py-20"
        >
          <Container className="text-center">
            <FadeIn>
              <p className="type-section text-gold mb-4">
                {featured.coupleNames}
              </p>
              <Label tone="inverse" className="!text-gold">
                {[featured.location, featured.mediaKinds.join(" · ")]
                  .filter(Boolean)
                  .join(" | ")}
              </Label>
            </FadeIn>
          </Container>
        </section>
      ) : null}

      <section
        className="bg-sand-light py-[var(--spacing-section)]"
        aria-live="polite"
      >
        <Container>
          {!grid.length ? (
            <FadeIn className="max-w-xl py-16 mx-auto text-center">
              <p className="type-section mb-4">No stories here yet</p>
              <BodyText>
                [PLACEHOLDER] Published weddings will appear in this curated
                collection. Adjust filters, or add stories in the admin CMS.
              </BodyText>
            </FadeIn>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-12">
              {grid.map((story, index) => {
                const cover = storyCoverAsset(story);
                return (
                  <article key={story.id}>
                    <RevealImage delay={Math.min(index * 0.05, 0.2)}>
                      <Link
                        href={`/work/${story.slug}`}
                        className="group block focus-visible:outline-none"
                      >
                        <div className="relative aspect-[3/4] overflow-hidden mb-4 bg-stone">
                          <MediaImage
                            asset={cover}
                            alt={cover?.alt || story.coupleNames}
                            fill
                            sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw"
                            className={cn(
                              "object-cover",
                              !reduce &&
                                "transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.03]",
                            )}
                          />
                        </div>
                        <Label
                          tone="default"
                          className={cn(
                            "text-left",
                            !reduce &&
                              "transition-opacity duration-500 group-hover:opacity-70",
                          )}
                        >
                          {story.coupleNames}
                          {story.location ? ` | ${story.location}` : ""}
                        </Label>
                      </Link>
                    </RevealImage>
                  </article>
                );
              })}
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
