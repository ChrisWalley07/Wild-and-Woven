import { getDataClient, statusFilter } from "@/lib/data/client";
import { mapFounder } from "@/lib/data/mappers";
import { seedFounders } from "@/lib/data/seed-placeholder";
import type { DataQueryOptions, Founder } from "@/lib/types/cms";

export async function getFounders(
  options: DataQueryOptions = {},
): Promise<Founder[]> {
  const supabase = await getDataClient();
  if (!supabase) {
    return options.preview
      ? seedFounders
      : seedFounders.filter((f) => f.status === "published");
  }

  let query = supabase
    .from("founders")
    .select(
      "*, portrait_media:media_assets!founders_portrait_media_id_fkey(*), working_media:media_assets!founders_working_media_id_fkey(*)",
    )
    .order("sort_order", { ascending: true });

  const publishedOnly = statusFilter(options.preview);
  if (publishedOnly) query = query.eq("status", publishedOnly);

  const { data, error } = await query;
  if (error || !data) {
    return options.preview
      ? seedFounders
      : seedFounders.filter((f) => f.status === "published");
  }
  return data.map((row) => mapFounder(row));
}
