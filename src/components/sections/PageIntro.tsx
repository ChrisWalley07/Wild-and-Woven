import { cn } from "@/lib/utils/cn";
import { Container } from "@/components/layout/Container";
import {
  BodyText,
  Label,
  Meta,
  PageTitle,
  Subheading,
} from "@/components/typography/Type";

type Props = {
  eyebrow?: string;
  title: string;
  titleAs?: "h1" | "h2" | "p";
  subheading?: string;
  lede?: string;
  meta?: string;
  tone?: "ivory" | "stone" | "white" | "charcoal";
  align?: "start" | "center";
  className?: string;
  children?: React.ReactNode;
};

const tones = {
  ivory: "bg-ivory text-charcoal",
  stone: "bg-stone text-charcoal",
  white: "bg-white text-charcoal",
  charcoal: "bg-charcoal text-ivory",
} as const;

/** Standard page opening — title, optional lede, no card chrome. */
export function PageIntro({
  eyebrow,
  title,
  titleAs = "h1",
  subheading,
  lede,
  meta,
  tone = "ivory",
  align = "start",
  className,
  children,
}: Props) {
  const inverse = tone === "charcoal";

  return (
    <header
      data-tone={tone}
      className={cn(
        "pt-[var(--spacing-section-sm)] pb-10 md:pb-14",
        tones[tone],
        className,
      )}
    >
      <Container
        width="prose"
        className={cn(align === "center" && "text-center mx-auto")}
      >
        {eyebrow ? (
          <Label tone={inverse ? "inverse" : "olive"} className="mb-4">
            {eyebrow}
          </Label>
        ) : null}
        <PageTitle
          as={titleAs}
          tone={inverse ? "inverse" : "default"}
          className="mb-4"
        >
          {title}
        </PageTitle>
        {subheading ? (
          <Subheading
            tone={inverse ? "inverse" : "muted"}
            className={cn("mb-5", inverse && "text-ivory/80")}
          >
            {subheading}
          </Subheading>
        ) : null}
        {lede ? (
          <BodyText
            size="lg"
            tone={inverse ? "inverse" : "muted"}
            className={cn(
              "prose-measure",
              align === "center" && "mx-auto",
              inverse && "text-ivory/70",
            )}
          >
            {lede}
          </BodyText>
        ) : null}
        {meta ? (
          <Meta tone={inverse ? "inverse" : "olive"} className="mt-6">
            {meta}
          </Meta>
        ) : null}
        {children}
      </Container>
    </header>
  );
}
