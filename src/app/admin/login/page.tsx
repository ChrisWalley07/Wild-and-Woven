import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export const metadata: Metadata = {
  title: "Admin login",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  const configured = isSupabaseConfigured();

  return (
    <div className="min-h-[70vh] py-16 bg-stone/25">
      <Container className="max-w-md">
        <p className="type-label mb-3">Secure</p>
        <h1 className="font-serif text-4xl mb-4">Admin login</h1>
        <p className="text-charcoal/75 mb-6">
          Sign-in uses Supabase Auth (email + password). When Supabase env is
          unset locally,{" "}
          <a href="/admin" className="underline">
            /admin
          </a>{" "}
          remains open for foundation inspection.
        </p>
        <p className="text-sm text-olive-ink border border-olive/30 bg-ivory px-4 py-3">
          {configured
            ? "Supabase is configured — create an Auth user and an admin_users row, then wire the email/password form (next CMS auth pass)."
            : "[PLACEHOLDER] Connect Supabase keys before enabling production protection."}
        </p>
      </Container>
    </div>
  );
}
