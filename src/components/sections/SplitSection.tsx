import { cn } from "@/lib/utils/cn";
import { Container } from "@/components/layout/Container";
import {
  EditorialGrid,
  EditorialGridCell,
} from "@/components/layout/EditorialGrid";
import { MediaImage } from "@/components/media/MediaImage";
import { RevealImage } from "@/components/motion/RevealImage";
import { FadeIn } from "@/components/motion/FadeIn";
import { BodyText, Label, SectionHeading } from "@/components/typography/Type";
import { Button } from "@/components/ui/Button";
import { ImageCaption } from "@/components/sections/ImageCaption";
import type { MediaAsset } from "@/lib/types/cms";

type Props = {
  eyebrow?: string;
  heading: string;
  body?: string;
  asset: MediaAsset | null | undefined;
  alt?: string;
  caption?: string | null;
  imagePosition?: "start" | "end";
  offset?: boolean;
  cta?: { href: string; label: string };
  tone?: "ivory" | "stone" | "white";
  className?: string;
  children?: React.ReactNode;
};

/** Asymmetric image + text editorial split. */
export function SplitSection({
  eyebrow,
  heading,
  body,
  asset,
  alt,
  caption,
  imagePosition = "start",
  offset = true,
  cta,
  tone = "ivory",
  className,
  children,
}: Props) {
  const tones = {
    ivory: "bg-ivory text-charcoal",
    stone: "bg-stone text-charcoal",
    white: "bg-white text-charcoal",
  } as const;

  const image = (
    <EditorialGridCell>
      <RevealImage>
        <figure>
          <div className="relative aspect-[4/5] md:aspect-[3/4] overflow-hidden">
            <MediaImage
              asset={asset}
              alt={alt}
              fill
              sizes="(max-width:768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <ImageCaption caption={caption ?? asset?.caption} />
        </figure>
      </RevealImage>
    </EditorialGridCell>
  );

  const copy = (
    <EditorialGridCell className="flex flex-col justify-end pb-2 md:pb-8">
      <FadeIn>
        {eyebrow ? (
          <Label className="mb-3">{eyebrow}</Label>
        ) : null}
        <SectionHeading className="mb-5">{heading}</SectionHeading>
        {body ? (
          <BodyText size="lg" className="mb-6 prose-measure">
            {body}
          </BodyText>
        ) : null}
        {children}
        {cta ? (
          <Button href={cta.href} variant="secondary" className="mt-2 w-fit">
            {cta.label}
          </Button>
        ) : null}
      </FadeIn>
    </EditorialGridCell>
  );

  return (
    <section
      data-tone={tone}
      className={cn("py-[var(--spacing-section)]", tones[tone], className)}
    >
      <Container>
        <EditorialGrid
          reverse={imagePosition === "end"}
          offset={offset}
        >
          {imagePosition === "start" ? (
            <>
              {image}
              {copy}
            </>
          ) : (
            <>
              {copy}
              {image}
            </>
          )}
        </EditorialGrid>
      </Container>
    </section>
  );
}
