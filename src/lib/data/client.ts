import { createSupabaseServerClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import type { DataQueryOptions } from "@/lib/types/cms";

export async function getDataClient() {
  if (!isSupabaseConfigured()) return null;
  return createSupabaseServerClient();
}

export function statusFilter(preview?: boolean) {
  return preview ? null : ("published" as const);
}

export type { DataQueryOptions };
