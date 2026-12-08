import { cn } from "@/lib/utils/cn";
import { Caption, Meta } from "@/components/typography/Type";

type Props = {
  caption?: string | null;
  credit?: string | null;
  className?: string;
  inverse?: boolean;
};

/** Standalone caption / credit line under photography. */
export function ImageCaption({
  caption,
  credit,
  className,
  inverse = false,
}: Props) {
  if (!caption && !credit) return null;

  return (
    <div className={cn("mt-3 space-y-1", className)}>
      {caption ? (
        <Caption as="figcaption" tone={inverse ? "inverse" : "olive"}>
          {caption}
        </Caption>
      ) : null}
      {credit ? (
        <Meta tone={inverse ? "inverse" : "muted"}>{credit}</Meta>
      ) : null}
    </div>
  );
}
