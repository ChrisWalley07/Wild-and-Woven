import { cn } from "@/lib/utils/cn";

type Width = "narrow" | "prose" | "content" | "wide" | "full";

const widths: Record<Width, string> = {
  narrow: "max-w-[var(--max-width-narrow)]",
  prose: "max-w-[var(--max-width-prose)]",
  content: "max-w-[var(--max-width)]",
  wide: "max-w-[var(--max-width-wide)]",
  full: "max-w-none",
};

export function Container({
  children,
  className,
  as: Tag = "div",
  width = "content",
  gutters = true,
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "section" | "header" | "footer" | "main" | "article";
  width?: Width;
  gutters?: boolean;
}) {
  return (
    <Tag
      className={cn(
        "mx-auto w-full",
        widths[width],
        gutters && "px-[var(--spacing-gutter)]",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
