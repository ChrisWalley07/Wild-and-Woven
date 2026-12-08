export type SupabasePublicEnv = {
  url: string;
  /** Publishable (or legacy anon) key for browser/server public client. */
  anonKey: string;
};

/**
 * Prefer the new publishable key names; fall back to legacy anon key names.
 * Cursor secret binding uses SUPABASE_PUBLISHABLE_KEY (NEXT_PUBLIC_* cannot be bound).
 * On Vercel, set NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY for the browser client.
 */
export function getSupabasePublicEnv(): SupabasePublicEnv | null {
  const url =
    process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() ||
    process.env.SUPABASE_URL?.trim() ||
    "";
  const anonKey =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim() ||
    process.env.SUPABASE_PUBLISHABLE_KEY?.trim() ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() ||
    process.env.SUPABASE_ANON_KEY?.trim() ||
    "";

  if (!url || !anonKey) return null;
  return { url, anonKey };
}

export function getSupabaseServiceRoleKey(): string | null {
  const key =
    process.env.SUPABASE_SECRET_KEY?.trim() ||
    process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() ||
    "";
  return key || null;
}

export function isSupabaseConfigured(): boolean {
  return getSupabasePublicEnv() !== null;
}
