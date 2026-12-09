import { Container } from "@/components/layout/Container";
import { FadeIn } from "@/components/motion/FadeIn";
import { BodyText } from "@/components/typography/Type";
import type { HomeIntroContent } from "@/lib/types/homepage";

export function HomeIntroduction({
  content,
  accent,
}: {
  content: HomeIntroContent;
  /** Own brand accent line (never reference-site copy). */
  accent?: string | null;
}) {
  return (
    <section
      id="introduction"
      className="bg-sand text-ink py-[var(--spacing-section)]"
      aria-labelledby="home-intro-heading"
    >
      <Container width="content">
        <FadeIn className="relative mx-auto max-w-[40rem] text-center">
          <span
            className="type-ghost-mark absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-ink"
            aria-hidden
          >
            W
          </span>
          <h2
            id="home-intro-heading"
            className="type-section relative z-10 mb-6 text-balance"
          >
            {content.heading}
          </h2>
          {accent ? (
            <p className="type-accent relative z-10 text-ink mb-8">
              {accent}
            </p>
          ) : null}
          <BodyText
            size="lg"
            className="relative z-10 text-pretty mx-auto max-w-md"
          >
            {content.body}
          </BodyText>
        </FadeIn>
      </Container>
    </section>
  );
}
