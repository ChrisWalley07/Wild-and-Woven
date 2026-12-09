/**
 * Admin keeps its own chrome — no public SiteHeader/SiteFooter.
 * Marketing routes use `(site)/layout` → SiteShell instead.
 */
export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <main id="admin-main" className="flex-1">{children}</main>;
}
