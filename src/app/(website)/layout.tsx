// Route group layout for all website (public-facing) pages
// Header and Footer are in the root layout; this wrapper
// ensures a consistent min-height so short pages don't leave
// the footer floating mid-screen.
export default function WebsiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="flex flex-col min-h-screen">{children}</div>;
}
