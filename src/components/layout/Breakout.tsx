import { cn } from "@/lib/utils/cn";

type Props = {
  children: React.ReactNode;
  className?: string;
  /** full viewport width vs capped wide measure */
  mode?: "full" | "wide";
};

/** Lets media escape the content column without cards. */
export function Breakout({ children, className, mode = "full" }: Props) {
  return (
    <div
      className={cn(mode === "full" ? "breakout" : "breakout-wide", className)}
    >
      {children}
    </div>
  );
}
