export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <main id="admin-main" className="flex-1">{children}</main>;
}
