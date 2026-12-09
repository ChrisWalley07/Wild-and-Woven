import { cn } from "@/lib/utils/cn";

/** Slow caps marquee divider — CMS/brand copy only, never reference text. */
export function MarqueeBand({
  text,
  className,
  tone = "olive",
}: {
  text: string;
  className?: string;
  tone?: "olive" | "charcoal" | "stone";
}) {
  const label = text.trim();
  if (!label) return null;

  const unit = `${label} · `;
  const loop = Array.from({ length: 8 }, () => unit).join("");

  return (
    <div
      className={cn(
        "overflow-hidden py-3",
        tone === "olive" && "bg-olive-mid text-gold",
        tone === "charcoal" && "bg-olive-deep text-mauve",
        tone === "stone" && "bg-sand text-ink",
        className,
      )}
      aria-hidden
    >
      <div className="marquee-track type-nav tracking-[0.14em] whitespace-nowrap">
        <span className="px-2">{loop}</span>
        <span className="px-2">{loop}</span>
      </div>
      <span className="sr-only">{label}</span>
    </div>
  );
}
