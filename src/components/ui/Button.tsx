import Link from "next/link";
import { cn } from "@/lib/utils/cn";

type Variant = "primary" | "secondary" | "ghost" | "inverse";

/**
 * Reference CTA: mauve fill + ink text/border → hover deep olive + gold
 * (0.5s), square corners.
 */
const variants: Record<Variant, string> = {
  primary:
    "bg-mauve text-ink border border-ink hover:bg-olive-deep hover:text-gold hover:border-gold",
  secondary:
    "bg-transparent text-ink border border-ink/40 hover:border-ink hover:bg-olive-deep hover:text-gold",
  ghost:
    "bg-transparent text-ink border border-transparent hover:border-ink/25",
  inverse:
    "bg-transparent text-gold border border-gold hover:bg-gold hover:text-olive-deep",
};

type CommonProps = {
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
};

type ButtonAsButton = CommonProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type ButtonAsLink = CommonProps & {
  href: string;
  type?: never;
  disabled?: never;
};

export function Button({
  variant = "primary",
  className,
  children,
  ...props
}: ButtonAsButton | ButtonAsLink) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 px-6 py-[0.7rem] type-nav tracking-[0.05em] transition-colors duration-500",
    variants[variant],
    className,
  );

  if ("href" in props && props.href) {
    const { href, ...rest } = props;
    return (
      <Link href={href} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  const buttonProps = props as ButtonAsButton;
  return (
    <button className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
