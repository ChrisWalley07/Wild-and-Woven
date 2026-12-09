import { Container } from "@/components/layout/Container";
import { FadeIn } from "@/components/motion/FadeIn";
import { BodyText, SectionHeading } from "@/components/typography/Type";
import type { HomeIntroContent } from "@/lib/types/homepage";

export function HomeIntroduction({ content }: { content: HomeIntroContent }) {
  return (
    <section
      id="introduction"
      className="bg-ivory text-charcoal py-[var(--spacing-section)]"
      aria-labelledby="home-intro-heading"
    >
      <Container width="content">
        <FadeIn className="max-w-[40rem] md:max-w-[46rem]">
          <SectionHeading id="home-intro-heading" className="mb-8">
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
