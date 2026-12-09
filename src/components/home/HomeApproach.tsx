import { Container } from "@/components/layout/Container";
import { FadeIn } from "@/components/motion/FadeIn";
import { BodyText, SectionHeading } from "@/components/typography/Type";
import type { HomeApproachContent } from "@/lib/types/homepage";

export function HomeApproach({ content }: { content: HomeApproachContent }) {
  return (
    <section
      className="bg-stone/40 text-charcoal py-[var(--spacing-section)]"
      aria-labelledby="home-approach-heading"
    >
      <Container>
        <FadeIn className="max-w-[44rem] mx-auto text-center md:text-left md:mx-0">
          <SectionHeading id="home-approach-heading" className="mb-8">
            {content.heading}
          </SectionHeading>
          <BodyText size="lg" className="text-pretty">
            {content.body}
          </BodyText>
        </FadeIn>
      </Container>
    </section>
  );
}
