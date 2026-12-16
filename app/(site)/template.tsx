/**
 * Route transition. Templates remount on navigation, which replays a short
 * CSS fade/rise. It is a Server Component, never blocks or delays the
 * navigation itself, and browser back/forward behave normally because
 * nothing is intercepted or held in memory.
 */
export default function SiteTemplate({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="page-enter">{children}</div>;
}
