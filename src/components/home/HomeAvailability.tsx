import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { FadeIn } from "@/components/motion/FadeIn";
import { BodyText, SectionHeading } from "@/components/typography/Type";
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
      className="bg-ivory text-charcoal py-[var(--spacing-section)] border-y border-charcoal/10"
      aria-labelledby="home-availability-heading"
    >
      <Container>
        <FadeIn className="max-w-[40rem]">
          <SectionHeading id="home-availability-heading" className="mb-6">
            {content.heading}
          </SectionHeading>
          <BodyText size="lg" className="mb-8 text-pretty">
            {body}
          </BodyText>
          <Link
            href={content.ctaHref}
            className="type-nav text-charcoal border-b border-charcoal/40 pb-1 hover:border-charcoal transition-colors inline-flex w-fit"
          >
            {content.ctaLabel}
          </Link>
        </FadeIn>
      </Container>
    </section>
  );
}
