import { getDataClient, statusFilter } from "@/lib/data/client";
import { mapJournalPost } from "@/lib/data/mappers";
import { seedJournalPosts } from "@/lib/data/seed-placeholder";
import type { DataQueryOptions, JournalPost } from "@/lib/types/cms";

export async function getJournalPosts(
  options: DataQueryOptions = {},
): Promise<JournalPost[]> {
  const supabase = await getDataClient();
  if (!supabase) {
    return options.preview
      ? seedJournalPosts
      : seedJournalPosts.filter((p) => p.status === "published");
  }

  let query = supabase
    .from("journal_posts")
    .select(
      "*, cover_media:media_assets!journal_posts_cover_media_id_fkey(*)",
    )
    .order("published_at", { ascending: false });

  const publishedOnly = statusFilter(options.preview);
  if (publishedOnly) query = query.eq("status", publishedOnly);

  const { data, error } = await query;
  if (error || !data) {
    return options.preview
      ? seedJournalPosts
      : seedJournalPosts.filter((p) => p.status === "published");
  }
  return data.map((row) => mapJournalPost(row));
}

export async function getJournalPostBySlug(
  slug: string,
  options: DataQueryOptions = {},
): Promise<JournalPost | null> {
  const posts = await getJournalPosts(options);
  return posts.find((post) => post.slug === slug) ?? null;
}
