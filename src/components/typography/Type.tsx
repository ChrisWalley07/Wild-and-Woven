import { cn } from "@/lib/utils/cn";

type Tone = "default" | "muted" | "inverse" | "olive";

const toneClass: Record<Tone, string> = {
  default: "text-charcoal",
  muted: "text-charcoal/75",
  inverse: "text-ivory",
  olive: "text-olive-ink",
};

type Common = {
  children: React.ReactNode;
  className?: string;
  tone?: Tone;
  balance?: boolean;
};

function withTone(
  base: string,
  { className, tone = "default", balance }: Common,
  extra?: string,
) {
  return cn(
    base,
    tone === "default" ? undefined : toneClass[tone],
    balance && "text-balance",
    extra,
    className,
  );
}

export function HeroHeading({
  as: Tag = "h1",
  children,
  className,
  tone = "default",
  balance = true,
}: Common & { as?: "h1" | "h2" | "p" }) {
  return (
    <Tag className={withTone("type-hero", { children, className, tone, balance })}>
      {children}
    </Tag>
  );
}

export function PageTitle({
  as: Tag = "h1",
  children,
  className,
  tone = "default",
  balance = true,
}: Common & { as?: "h1" | "h2" | "p" }) {
  return (
    <Tag className={withTone("type-page", { children, className, tone, balance })}>
      {children}
    </Tag>
  );
}

export function SectionHeading({
  as: Tag = "h2",
  children,
  className,
  tone = "default",
  balance = true,
  id,
}: Common & { as?: "h2" | "h3" | "p"; id?: string }) {
  return (
    <Tag
      id={id}
      className={withTone("type-section", { children, className, tone, balance })}
    >
      {children}
    </Tag>
  );
}

export function Subheading({
  as: Tag = "p",
  children,
  className,
  tone = "muted",
  balance = true,
}: Common & { as?: "h3" | "h4" | "p" }) {
  return (
    <Tag
      className={withTone("type-subhead", { children, className, tone, balance })}
    >
      {children}
    </Tag>
  );
}

export function BodyText({
  as: Tag = "p",
  children,
  className,
  tone = "muted",
  size = "base",
}: Common & { as?: "p" | "div" | "span"; size?: "base" | "lg" }) {
  return (
    <Tag
      className={withTone(size === "lg" ? "type-body-lg" : "type-body", {
        children,
        className,
        tone,
      })}
    >
      {children}
    </Tag>
  );
}

export function Label({
  as: Tag = "p",
  children,
  className,
  tone = "olive",
}: Common & { as?: "p" | "span" | "div" }) {
  return (
    <Tag
      className={cn(
        "type-label",
        tone === "inverse" && "text-ivory/75",
        tone === "default" && "text-charcoal",
        tone === "muted" && "text-charcoal/60",
        tone === "olive" && "text-olive-ink",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

export function Caption({
  as: Tag = "p",
  children,
  className,
  tone = "olive",
}: Common & { as?: "p" | "figcaption" | "span" }) {
  return (
    <Tag
      className={cn(
        "type-caption",
        tone === "inverse" && "text-ivory/65",
        tone === "default" && "text-charcoal/70",
        tone === "muted" && "text-charcoal/55",
        tone === "olive" && "text-olive-ink",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

export function Meta({
  as: Tag = "p",
  children,
  className,
  tone = "olive",
}: Common & { as?: "p" | "span" | "time" }) {
  return (
    <Tag
      className={cn(
        "type-meta",
        tone === "inverse" && "text-ivory/55",
        tone === "default" && "text-charcoal/65",
        tone === "muted" && "text-charcoal/50",
        tone === "olive" && "text-olive-ink",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
