import { parseHailoEmbed } from "@/lib/hailo/embed";

export function HailoEmbed({
  embedCode,
  className,
}: {
  embedCode: string | null | undefined;
  className?: string;
}) {
  const parsed = parseHailoEmbed(embedCode);

  if (!parsed.ok) {
    return (
      <div
        className={
          className ??
          "aspect-video bg-charcoal text-ivory/75 flex items-center justify-center px-6 text-center"
        }
        role="status"
      >
        <div>
          <p className="nav-label text-olive mb-2">Hailo film</p>
          <p className="font-serif text-2xl mb-2">[PLACEHOLDER] Embed</p>
          <p className="text-sm text-ivory/55 max-w-md mx-auto">
            Paste the official Hailo Studio embed code in the CMS. {parsed.reason}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={className ?? "aspect-video bg-charcoal"}>
      <iframe
        src={parsed.src}
        title={parsed.title}
        className="h-full w-full border-0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
      />
    </div>
  );
}
