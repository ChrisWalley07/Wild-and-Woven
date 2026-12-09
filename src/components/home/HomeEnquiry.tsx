import { Container } from "@/components/layout/Container";
import { FadeIn } from "@/components/motion/FadeIn";
import { Button } from "@/components/ui/Button";
import type { HomeEnquiryContent } from "@/lib/types/homepage";

export function HomeEnquiry({
  content,
  accent,
}: {
  content: HomeEnquiryContent;
  accent?: string | null;
}) {
  return (
    <section
      className="bg-sand text-ink py-[var(--spacing-section)]"
      aria-labelledby="home-enquiry-heading"
    >
      <Container>
        <FadeIn className="mx-auto max-w-[40rem] text-center">
          <h2 id="home-enquiry-heading" className="type-section mb-5">
            {content.heading}
          </h2>
          {accent ? (
            <p className="type-accent text-ink mb-10">{accent}</p>
          ) : (
            <div className="mb-10" />
          )}
          <Button href={content.ctaHref}>{content.ctaLabel}</Button>
        </FadeIn>
      </Container>
    </section>
  );
}
