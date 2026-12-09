"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { SmartBackgroundMedia } from "@/components/media/SmartBackgroundMedia";
import { FadeIn } from "@/components/motion/FadeIn";
import { BodyText, HeroHeading } from "@/components/typography/Type";
import type { HomeHeroContent } from "@/lib/types/homepage";
import type { MediaAsset } from "@/lib/types/cms";

type Props = {
  content: HomeHeroContent;
  video: MediaAsset | null;
  poster: MediaAsset | null;
  fallback: MediaAsset | null;
};

export function HomeHero({ content, video, poster, fallback }: Props) {
  const reduce = useReducedMotion();

  return (
    <section
      data-tone="charcoal"
      className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-charcoal text-ivory"
      aria-label="Homepage hero"
    >
      <SmartBackgroundMedia
        video={video}
        poster={poster}
        fallback={fallback}
        priority
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-charcoal/92 via-charcoal/45 to-charcoal/25"
        aria-hidden
      />

      <Container className="relative z-10 w-full pb-24 pt-28 sm:pb-28 md:pt-32 lg:pb-16">
        <FadeIn y={20}>
          <p className="type-brand text-[clamp(1.1rem,2.4vw,1.65rem)] text-ivory mb-5 md:mb-7 tracking-[0.12em]">
            {content.brandMark}
          </p>
          <HeroHeading
            as="h1"
            tone="inverse"
            className="max-w-4xl mb-4 md:mb-5 text-balance !text-[clamp(2.35rem,1.1rem+5.5vw,5.25rem)]"
          >
            {content.headline}
          </HeroHeading>
          <BodyText className="max-w-xl text-ivory/75 mb-8 md:mb-10" size="lg">
            {content.supportingText}
          </BodyText>
          <Link
            href={content.enquireHref}
            className="type-nav text-ivory border-b border-ivory/50 pb-1 hover:border-ivory transition-colors w-fit inline-flex"
          >
            {content.enquireLabel}
          </Link>
        </FadeIn>
      </Container>

      <a
        href="#introduction"
        className="absolute bottom-5 left-[var(--spacing-gutter)] z-10 group inline-flex flex-col items-start gap-2 text-ivory/60 hover:text-ivory transition-colors"
      >
        <span className="type-label text-ivory/55">{content.scrollLabel}</span>
        <motion.span
          aria-hidden
          className="block h-8 w-px bg-ivory/40 origin-top"
          animate={
            reduce ? undefined : { scaleY: [1, 0.55, 1], opacity: [0.4, 1, 0.4] }
          }
          transition={
            reduce
              ? undefined
              : { duration: 2.2, repeat: Infinity, ease: "easeInOut" }
          }
        />
      </a>
    </section>
  );
}
