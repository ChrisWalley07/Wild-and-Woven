import Link from "next/link";
import { cn } from "@/lib/utils/cn";

type Variant = "primary" | "secondary" | "nav" | "subtle";

const variants: Record<Variant, string> = {
  primary:
    "type-nav text-charcoal hover-underline underline-offset-4 decoration-charcoal/40",
  secondary:
    "type-nav text-olive-ink hover:text-charcoal hover-underline underline-offset-4",
  nav: "type-nav text-charcoal/80 hover:text-charcoal transition-colors duration-300",
  subtle:
    "type-body text-charcoal/75 hover:text-charcoal hover-underline underline-offset-4",
};

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  onClick?: () => void;
  external?: boolean;
};

/** Primary / secondary text links — no pill chrome. */
export function TextLink({
  href,
  children,
  variant = "primary",
  className,
  onClick,
  external,
}: Props) {
  const classes = cn(variants[variant], "inline-flex w-fit", className);

  if (external) {
    return (
      <a
        href={href}
        className={classes}
        onClick={onClick}
        rel="noopener noreferrer"
        target="_blank"
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} onClick={onClick}>
      {children}
    </Link>
  );
}
