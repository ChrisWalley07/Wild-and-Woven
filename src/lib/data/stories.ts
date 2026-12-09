import { getDataClient, statusFilter } from "@/lib/data/client";
import { mapCollection, mapStory } from "@/lib/data/mappers";
import { seedCollections, seedStories } from "@/lib/data/seed-placeholder";
import type {
  Collection,
  DataQueryOptions,
  WeddingStory,
} from "@/lib/types/cms";

export async function getWeddingStories(
  options: DataQueryOptions = {},
): Promise<WeddingStory[]> {
  const supabase = await getDataClient();
  if (!supabase) {
    return filterStatus(seedStories, options.preview);
  }

  let query = supabase
    .from("wedding_stories")
    .select("*, cover_media:media_assets!wedding_stories_cover_media_id_fkey(*)")
    .order("sort_order", { ascending: true });

  const publishedOnly = statusFilter(options.preview);
  if (publishedOnly) query = query.eq("status", publishedOnly);

  const { data, error } = await query;
  if (error || !data) return filterStatus(seedStories, options.preview);
  return data.map((row) => mapStory(row));
}

/** Homepage featured weddings — featured flag + featured_sort_order. */
export async function getFeaturedWeddingStories(
  options: DataQueryOptions = {},
): Promise<WeddingStory[]> {
  const supabase = await getDataClient();
  if (!supabase) {
    return filterStatus(seedStories, options.preview)
      .filter((story) => story.featured)
      .sort((a, b) => a.featuredSortOrder - b.featuredSortOrder);
  }

  let query = supabase
    .from("wedding_stories")
    .select("*, cover_media:media_assets!wedding_stories_cover_media_id_fkey(*)")
    .eq("featured", true)
    .order("featured_sort_order", { ascending: true });

  const publishedOnly = statusFilter(options.preview);
  if (publishedOnly) query = query.eq("status", publishedOnly);

  const { data, error } = await query;
  if (error || !data) {
    return filterStatus(seedStories, options.preview)
      .filter((story) => story.featured)
      .sort((a, b) => a.featuredSortOrder - b.featuredSortOrder);
  }
  return data.map((row) => mapStory(row));
}

export async function getWeddingStoryBySlug(
  slug: string,
  options: DataQueryOptions = {},
): Promise<WeddingStory | null> {
  const supabase = await getDataClient();
  if (!supabase) {
    return (
      filterStatus(seedStories, options.preview).find((s) => s.slug === slug) ??
      null
    );
  }

  let query = supabase
    .from("wedding_stories")
    .select("*, cover_media:media_assets!wedding_stories_cover_media_id_fkey(*)")
    .eq("slug", slug);

  const publishedOnly = statusFilter(options.preview);
  if (publishedOnly) query = query.eq("status", publishedOnly);

  const { data, error } = await query.maybeSingle();
  if (error || !data) {
    return (
      filterStatus(seedStories, options.preview).find((s) => s.slug === slug) ??
      null
    );
  }
  return mapStory(data);
}

export async function getCollections(
  options: DataQueryOptions = {},
): Promise<Collection[]> {
  const supabase = await getDataClient();
  if (!supabase) return filterStatus(seedCollections, options.preview);

  let query = supabase
    .from("collections")
    .select("*, cover_media:media_assets!collections_cover_media_id_fkey(*)")
    .order("sort_order", { ascending: true });

  const publishedOnly = statusFilter(options.preview);
  if (publishedOnly) query = query.eq("status", publishedOnly);

  const { data, error } = await query;
  if (error || !data) return filterStatus(seedCollections, options.preview);
  return data.map((row) => mapCollection(row));
}

function filterStatus<T extends { status: string }>(
  rows: T[],
  preview?: boolean,
): T[] {
  if (preview) return rows;
  return rows.filter((row) => row.status === "published");
}
