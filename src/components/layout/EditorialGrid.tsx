import { cn } from "@/lib/utils/cn";

type Props = {
  children: React.ReactNode;
  className?: string;
  reverse?: boolean;
  offset?: boolean;
};

/** Asymmetric two-column editorial composition. */
export function EditorialGrid({
  children,
  className,
  reverse = false,
  offset = false,
}: Props) {
  return (
    <div
      className={cn(
        "grid-editorial",
        reverse && "grid-editorial-reverse",
        offset && "grid-editorial-offset",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function EditorialGridCell({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={cn("min-w-0", className)}>{children}</div>;
}
