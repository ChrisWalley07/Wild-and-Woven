import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { SmartBackgroundMedia } from "@/components/media/SmartBackgroundMedia";
import { FadeIn } from "@/components/motion/FadeIn";
import {
  BodyText,
  Label,
  SectionHeading,
} from "@/components/typography/Type";
import type { HomeFilmContent } from "@/lib/types/homepage";
import type { MediaAsset } from "@/lib/types/cms";

type Props = {
  content: HomeFilmContent;
  still: MediaAsset | null;
  video: MediaAsset | null;
};

export function HomeFilmFeature({ content, still, video }: Props) {
  return (
    <section
      data-tone="charcoal"
      className="relative isolate overflow-hidden bg-charcoal text-ivory py-[var(--spacing-section)] min-h-[70vh] flex items-end"
      aria-labelledby="home-film-heading"
    >
      <SmartBackgroundMedia video={video} poster={still} fallback={still} />
      <div
        className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/70 to-charcoal/35"
        aria-hidden
      />

      <Container className="relative z-10">
        <FadeIn className="max-w-xl">
          <Label tone="inverse" className="mb-4">
            {content.eyebrow}
          </Label>
          <SectionHeading
            id="home-film-heading"
            tone="inverse"
            className="mb-5"
          >
            {content.heading}
          </SectionHeading>
          <BodyText className="text-ivory/70 mb-8" size="lg">
            {content.body}
          </BodyText>
          <Link
            href={content.ctaHref}
            className="type-nav text-ivory border-b border-ivory/55 pb-1 hover:border-ivory transition-colors inline-flex w-fit"
          >
            {content.ctaLabel}
          </Link>
        </FadeIn>
      </Container>
    </section>
  );
}
