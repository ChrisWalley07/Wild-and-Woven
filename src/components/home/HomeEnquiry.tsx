import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { FadeIn } from "@/components/motion/FadeIn";
import { SectionHeading } from "@/components/typography/Type";
import type { HomeEnquiryContent } from "@/lib/types/homepage";

export function HomeEnquiry({ content }: { content: HomeEnquiryContent }) {
  return (
    <section
      className="bg-ivory text-charcoal py-[var(--spacing-section)]"
      aria-labelledby="home-enquiry-heading"
    >
      <Container>
        <FadeIn className="max-w-[44rem]">
          <SectionHeading id="home-enquiry-heading" className="mb-8">
            {content.heading}
          </SectionHeading>
          <Link
            href={content.ctaHref}
            className="type-nav text-lg tracking-[0.14em] text-charcoal border-b border-charcoal pb-1 hover:opacity-70 transition-opacity inline-flex w-fit"
          >
            {content.ctaLabel}
          </Link>
        </FadeIn>
      </Container>
    </section>
  );
}
