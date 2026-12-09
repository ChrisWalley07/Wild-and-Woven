"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { MediaImage } from "@/components/media/MediaImage";
import { FadeIn } from "@/components/motion/FadeIn";
import { RevealImage } from "@/components/motion/RevealImage";
import { BodyText, Meta, PageTitle } from "@/components/typography/Type";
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

const layouts = [
  { column: "md:col-span-7", frame: "aspect-[16/11]", offset: "" },
  { column: "md:col-span-5", frame: "aspect-[3/4]", offset: "md:mt-20" },
  { column: "md:col-span-5", frame: "aspect-square", offset: "md:mt-8" },
  {
    column: "md:col-span-7",
    frame: "aspect-[4/5] md:aspect-[5/6]",
    offset: "md:-mt-10",
  },
  { column: "md:col-span-6", frame: "aspect-[16/10]", offset: "" },
  { column: "md:col-span-6", frame: "aspect-[3/4]", offset: "md:mt-16" },
] as const;

export function WorkPortfolio({ heading, lede, stories }: Props) {
  const [filter, setFilter] = useState<PortfolioFilter>("all");
  const reduce = useReducedMotion();
  const visible = useMemo(
    () => filterWeddingStories(stories, filter),
    [stories, filter],
  );

  return (
    <>
      <header className="bg-ivory pt-[var(--spacing-section-sm)] pb-10 md:pb-14">
        <Container width="prose">
          <FadeIn>
            <p className="type-label mb-4">The Work</p>
            <PageTitle className="mb-5">{heading}</PageTitle>
            <BodyText size="lg">{lede}</BodyText>
          </FadeIn>
        </Container>
      </header>

      <div className="border-y border-charcoal/10 bg-white/70">
        <Container>
          <div
            role="toolbar"
            aria-label="Filter weddings"
            className="flex flex-wrap gap-x-5 gap-y-3 py-4"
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
                    "type-nav pb-1 border-b transition-colors",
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

      <section
        className="bg-ivory py-[var(--spacing-section)]"
        aria-live="polite"
      >
        <Container>
          {!visible.length ? (
            <FadeIn className="max-w-xl py-16">
              <p className="font-serif text-3xl mb-4">No stories here yet</p>
              <BodyText>
                [PLACEHOLDER] Published weddings will appear in this curated
                collection. Adjust filters, or add stories in the admin CMS.
              </BodyText>
            </FadeIn>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-x-8 md:gap-y-20">
              {visible.map((story, index) => {
                const layout = layouts[index % layouts.length];
                const cover = storyCoverAsset(story);
                return (
                  <article
                    key={story.id}
                    className={cn("min-w-0", layout.column, layout.offset)}
                  >
                    <RevealImage delay={Math.min(index * 0.05, 0.2)}>
                      <Link
                        href={`/work/${story.slug}`}
                        className="group block focus-visible:outline-none"
                      >
                        <div
                          className={cn(
                            "relative overflow-hidden mb-5 bg-stone",
                            layout.frame,
                          )}
                        >
                          <MediaImage
                            asset={cover}
                            alt={cover?.alt || story.coupleNames}
                            fill
                            sizes="(max-width:768px) 100vw, 55vw"
                            className={cn(
                              "object-cover",
                              !reduce &&
                                "transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.03]",
                            )}
                          />
                        </div>
                        <p
                          className={cn(
                            "font-serif text-[clamp(1.45rem,1.1rem+1.4vw,2.1rem)] mb-2",
                            !reduce &&
                              "transition-opacity duration-300 group-hover:opacity-75",
                          )}
                        >
                          {story.coupleNames}
                        </p>
                        {story.location ? (
                          <Meta>{story.location}</Meta>
                        ) : null}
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
