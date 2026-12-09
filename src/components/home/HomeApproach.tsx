import { Container } from "@/components/layout/Container";
import { FadeIn } from "@/components/motion/FadeIn";
import { BodyText } from "@/components/typography/Type";
import type { HomeApproachContent } from "@/lib/types/homepage";

export function HomeApproach({ content }: { content: HomeApproachContent }) {
  return (
    <section
      className="bg-sand text-ink py-[var(--spacing-section)]"
      aria-labelledby="home-approach-heading"
    >
      <Container>
        <FadeIn className="relative mx-auto max-w-[36rem] text-center">
          <span
            className="type-ghost-mark absolute left-1/2 top-0 -translate-x-1/2 text-ink"
            aria-hidden
          >
            &
          </span>
          <h2
            id="home-approach-heading"
            className="type-section relative z-10 mb-8"
          >
            {content.heading}
          </h2>
          <BodyText size="lg" className="relative z-10 text-pretty">
            {content.body}
          </BodyText>
        </FadeIn>
      </Container>
    </section>
  );
}
