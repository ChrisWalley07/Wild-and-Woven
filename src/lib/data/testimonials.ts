import { getDataClient, statusFilter } from "@/lib/data/client";
import { mapTestimonial } from "@/lib/data/mappers";
import { seedTestimonials } from "@/lib/data/seed-placeholder";
import type { DataQueryOptions, Testimonial } from "@/lib/types/cms";

export async function getTestimonials(
  options: DataQueryOptions = {},
): Promise<Testimonial[]> {
  const supabase = await getDataClient();
  if (!supabase) {
    return options.preview
      ? seedTestimonials
      : seedTestimonials.filter((t) => t.status === "published");
  }

  let query = supabase
    .from("testimonials")
    .select("*")
    .order("sort_order", { ascending: true });

  const publishedOnly = statusFilter(options.preview);
  if (publishedOnly) query = query.eq("status", publishedOnly);

  const { data, error } = await query;
  if (error || !data) {
    return options.preview
      ? seedTestimonials
      : seedTestimonials.filter((t) => t.status === "published");
  }
  return data.map((row) => mapTestimonial(row));
}
