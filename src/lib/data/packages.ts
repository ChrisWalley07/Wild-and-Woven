import { getDataClient, statusFilter } from "@/lib/data/client";
import { mapPackage } from "@/lib/data/mappers";
import { seedPackages } from "@/lib/data/seed-placeholder";
import type { DataQueryOptions, Package } from "@/lib/types/cms";

export async function getPackages(
  options: DataQueryOptions = {},
): Promise<Package[]> {
  const supabase = await getDataClient();
  if (!supabase) {
    return options.preview
      ? seedPackages
      : seedPackages.filter((p) => p.status === "published");
  }

  let query = supabase
    .from("packages")
    .select("*")
    .order("sort_order", { ascending: true });

  const publishedOnly = statusFilter(options.preview);
  if (publishedOnly) query = query.eq("status", publishedOnly);

  const { data, error } = await query;
  if (error || !data) {
    return options.preview
      ? seedPackages
      : seedPackages.filter((p) => p.status === "published");
  }
  return data.map((row) => mapPackage(row));
}
