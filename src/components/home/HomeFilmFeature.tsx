import { Container } from "@/components/layout/Container";
import { SmartBackgroundMedia } from "@/components/media/SmartBackgroundMedia";
import { FadeIn } from "@/components/motion/FadeIn";
import { BodyText, Label } from "@/components/typography/Type";
import { Button } from "@/components/ui/Button";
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
      className="relative isolate overflow-hidden bg-olive-deep text-sand py-[var(--spacing-section)] min-h-[70vh] flex items-end"
      aria-labelledby="home-film-heading"
    >
      <SmartBackgroundMedia video={video} poster={still} fallback={still} />
      <div
        className="absolute inset-0 bg-gradient-to-r from-olive-deep/90 via-olive-deep/70 to-olive-deep/35"
        aria-hidden
      />

      <Container className="relative z-10">
        <FadeIn className="max-w-xl">
          <Label tone="inverse" className="mb-4 !text-gold">
            {content.eyebrow}
          </Label>
          <h2
            id="home-film-heading"
            className="type-section text-gold mb-5"
          >
            {content.heading}
          </h2>
          <BodyText className="text-sand-light mb-8" size="lg">
            {content.body}
          </BodyText>
          <Button href={content.ctaHref} variant="primary">
            {content.ctaLabel}
          </Button>
        </FadeIn>
      </Container>
    </section>
  );
}
