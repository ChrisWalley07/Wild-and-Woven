import { getDataClient } from "@/lib/data/client";
import { mapSiteSettings } from "@/lib/data/mappers";
import { seedSiteSettings } from "@/lib/data/seed-placeholder";
import type { DataQueryOptions, SiteSettings } from "@/lib/types/cms";

export async function getSiteSettings(
  options: DataQueryOptions = {},
): Promise<SiteSettings> {
  void options;
  const supabase = await getDataClient();
  if (!supabase) return seedSiteSettings;

  const { data, error } = await supabase
    .from("site_settings")
    .select("*")
    .eq("id", 1)
    .maybeSingle();

  if (error || !data) return seedSiteSettings;
  return mapSiteSettings(data);
}
