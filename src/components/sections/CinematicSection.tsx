import { cn } from "@/lib/utils/cn";
import { Container } from "@/components/layout/Container";
import { MediaVideo } from "@/components/media/MediaVideo";
import { FadeIn } from "@/components/motion/FadeIn";
import { BodyText, Label, SectionHeading } from "@/components/typography/Type";
import { Button } from "@/components/ui/Button";
import type { MediaAsset } from "@/lib/types/cms";

type Props = {
  eyebrow?: string;
  heading: string;
  body?: string;
  video?: MediaAsset | null;
  poster?: MediaAsset | null;
  cta?: { href: string; label: string };
  className?: string;
  children?: React.ReactNode;
};

/** Dark charcoal film moment — immersive, not a card. */
export function CinematicSection({
  eyebrow,
  heading,
  body,
  video,
  poster,
  cta,
  className,
  children,
}: Props) {
  return (
    <section
      data-tone="charcoal"
      className={cn(
        "bg-charcoal text-ivory py-[var(--spacing-section)]",
        className,
      )}
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14 lg:items-end">
          <FadeIn>
            {eyebrow ? (
              <Label tone="inverse" className="mb-3">
                {eyebrow}
              </Label>
            ) : null}
            <SectionHeading tone="inverse" className="mb-5">
              {heading}
            </SectionHeading>
            {body ? (
              <BodyText className="text-ivory/70 mb-8 prose-measure">
                {body}
              </BodyText>
            ) : null}
            {cta ? (
              <Button href={cta.href} variant="inverse">
                {cta.label}
              </Button>
            ) : null}
            {children}
          </FadeIn>
          <FadeIn delay={0.08}>
            <MediaVideo
              asset={video}
              posterAsset={poster}
              className="w-full"
            />
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
