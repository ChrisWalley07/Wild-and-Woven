import { getDataClient, statusFilter } from "@/lib/data/client";
import { mapPage } from "@/lib/data/mappers";
import { seedHomePage, seedWorkPage } from "@/lib/data/seed-placeholder";
import type { DataQueryOptions, PageContent } from "@/lib/types/cms";

const seedBySlug: Record<string, PageContent> = {
  home: seedHomePage,
  work: seedWorkPage,
};

export async function getPageBySlug(
  slug: string,
  options: DataQueryOptions = {},
): Promise<PageContent | null> {
  const supabase = await getDataClient();
  if (!supabase) return seedBySlug[slug] ?? null;

  let query = supabase
    .from("pages")
    .select(
      "*, hero_media:media_assets!pages_hero_media_id_fkey(*), hero_video:media_assets!pages_hero_video_media_id_fkey(*), hero_poster:media_assets!pages_hero_poster_media_id_fkey(*)",
    )
    .eq("slug", slug);

  const publishedOnly = statusFilter(options.preview);
  if (publishedOnly) query = query.eq("status", publishedOnly);

  const { data, error } = await query.maybeSingle();
  if (error || !data) return seedBySlug[slug] ?? null;
  return mapPage(data);
}
