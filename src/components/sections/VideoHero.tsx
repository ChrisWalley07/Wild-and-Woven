import { cn } from "@/lib/utils/cn";
import { Container } from "@/components/layout/Container";
import { MediaImage } from "@/components/media/MediaImage";
import { MediaVideo } from "@/components/media/MediaVideo";
import { FadeIn } from "@/components/motion/FadeIn";
import {
  BodyText,
  HeroHeading,
  Label,
} from "@/components/typography/Type";
import { Button } from "@/components/ui/Button";
import type { MediaAsset } from "@/lib/types/cms";

type Props = {
  eyebrow?: string;
  title: string;
  titleAs?: "h1" | "h2" | "p";
  lede?: string;
  video?: MediaAsset | null;
  poster?: MediaAsset | null;
  fallbackImage?: MediaAsset | null;
  primaryCta?: { href: string; label: string };
  secondaryCta?: { href: string; label: string };
  className?: string;
  minHeightClassName?: string;
};

/**
 * Full-bleed cinematic hero. Prefers video when available; falls back to still.
 * Content via props only.
 */
export function VideoHero({
  eyebrow,
  title,
  titleAs = "h1",
  lede,
  video,
  poster,
  fallbackImage,
  primaryCta,
  secondaryCta,
  className,
  minHeightClassName = "min-h-[78vh] md:min-h-[88vh]",
}: Props) {
  const hasVideo = video?.resourceType === "video";

  return (
    <section
      data-tone="charcoal"
      className={cn(
        "relative isolate flex items-end overflow-hidden bg-charcoal text-ivory",
        minHeightClassName,
        className,
      )}
    >
      <div className="absolute inset-0 -z-10" aria-hidden>
        {hasVideo ? (
          <MediaVideo
            asset={video}
            posterAsset={poster ?? fallbackImage}
            framed={false}
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <div className="relative h-full w-full">
            <MediaImage
              asset={fallbackImage ?? poster}
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/35 to-charcoal/20" />
      </div>

      <Container className="relative pb-14 pt-28 md:pb-20 md:pt-36">
        <FadeIn y={20}>
          {eyebrow ? (
            <Label tone="inverse" className="mb-4">
              {eyebrow}
            </Label>
          ) : null}
          <HeroHeading as={titleAs} tone="inverse" className="max-w-4xl mb-5">
            {title}
          </HeroHeading>
          {lede ? (
            <BodyText
              size="lg"
              className="max-w-xl text-ivory/75 mb-8"
            >
              {lede}
            </BodyText>
          ) : null}
          {(primaryCta || secondaryCta) && (
            <div className="flex flex-wrap gap-3">
              {primaryCta ? (
                <Button href={primaryCta.href} variant="inverse">
                  {primaryCta.label}
                </Button>
              ) : null}
              {secondaryCta ? (
                <Button
                  href={secondaryCta.href}
                  variant="ghost"
                  className="text-ivory border-ivory/40 hover:border-ivory"
                >
                  {secondaryCta.label}
                </Button>
              ) : null}
            </div>
          )}
        </FadeIn>
      </Container>
    </section>
  );
}
