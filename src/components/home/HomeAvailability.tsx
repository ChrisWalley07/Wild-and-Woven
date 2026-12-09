import { Container } from "@/components/layout/Container";
import { FadeIn } from "@/components/motion/FadeIn";
import { BodyText } from "@/components/typography/Type";
import { Button } from "@/components/ui/Button";
import type { HomeAvailabilityContent } from "@/lib/types/homepage";

type Props = {
  content: HomeAvailabilityContent;
  weddingsPerMonth: number | null;
};

export function HomeAvailability({ content, weddingsPerMonth }: Props) {
  const count =
    weddingsPerMonth != null && Number.isFinite(weddingsPerMonth)
      ? String(weddingsPerMonth)
      : "[count]";
  const body = content.body.replaceAll("{count}", count);

  return (
    <section
      data-tone="charcoal"
      className="bg-olive-deep text-sand py-[var(--spacing-section)]"
      aria-labelledby="home-availability-heading"
    >
      <Container>
        <FadeIn className="mx-auto max-w-[36rem] text-center">
          <h2
            id="home-availability-heading"
            className="type-section text-gold mb-6"
          >
            {content.heading}
          </h2>
          <BodyText size="lg" className="mb-10 text-pretty text-sand-light">
            {body}
          </BodyText>
          <Button href={content.ctaHref} variant="primary">
            {content.ctaLabel}
          </Button>
        </FadeIn>
      </Container>
    </section>
  );
}
