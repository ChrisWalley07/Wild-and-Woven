import type { Metadata } from "next";
import { draftMode } from "next/headers";
import { PageFade } from "@/components/motion/PageFade";
import { WorkPortfolio } from "@/components/work/WorkPortfolio";
import { getPageBySlug, getWeddingStories } from "@/lib/data";
import { absoluteUrl } from "@/lib/site";

/** Draft preview + live CMS reads make this route request-time. */
export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPageBySlug("work");
  const title = page?.seoTitle ?? "The Work | WILD & WOVEN";
  const description =
    page?.seoDescription ??
    "An evolving collection of celebrations, places and people that have stayed with us.";

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: absoluteUrl("/work") },
    openGraph: {
      title,
      description,
      url: absoluteUrl("/work"),
    },
  };
}

export default async function WorkPage() {
  const { isEnabled: preview } = await draftMode();
  const [page, stories] = await Promise.all([
    getPageBySlug("work", { preview }),
    getWeddingStories({ preview }),
  ]);

  const intro = page?.sections.find((s) => s.type === "work_intro");
  const heading = String(intro?.heading ?? "Stories, beautifully told.");
  const lede = String(
    intro?.body ??
      "An evolving collection of celebrations, places and people that have stayed with us.",
  );

  return (
    <PageFade>
      {preview ? (
        <div className="bg-charcoal text-ivory text-center text-sm py-2">
          Draft preview —{" "}
          <a className="underline" href="/api/preview/disable">
            Exit preview
          </a>
        </div>
      ) : null}
      <WorkPortfolio heading={heading} lede={lede} stories={stories} />
    </PageFade>
  );
}
