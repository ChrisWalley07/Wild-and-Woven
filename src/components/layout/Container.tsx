import { cn } from "@/lib/utils/cn";

export function Container({
  children,
  className,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "section" | "header" | "footer" | "main" | "article";
}) {
  return (
    <Tag
      className={cn(
        "mx-auto w-full max-w-[var(--max-width)] px-[var(--spacing-gutter)]",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
