import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";

export const metadata: Metadata = {
  title: "Admin login",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return (
    <div className="min-h-[70vh] py-16">
      <Container className="max-w-md">
        <p className="nav-label text-olive mb-3">Secure</p>
        <h1 className="font-serif text-4xl mb-4">Admin login</h1>
        <p className="text-charcoal/75 mb-6">
          [PLACEHOLDER] Supabase Auth sign-in form arrives in Stage 2 (email /
          password or magic link — owner decision).
        </p>
        <p className="text-sm text-olive">
          Set Supabase keys, create an Auth user, and insert a row in{" "}
          <code>admin_users</code> before enabling production protection.
        </p>
      </Container>
    </div>
  );
}
