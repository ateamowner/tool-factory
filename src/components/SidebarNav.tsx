import Link from "next/link";
import type { NavCategory } from "@/lib/nav";

export function normalizePath(pathname: string | null): string {
  if (!pathname) return "/";
  const trimmed = pathname.replace(/\/+$/, "");
  return trimmed || "/";
}

/** Shared markup for the desktop sidebar and the mobile drawer. */
export function SidebarNav({
  nav,
  pathname,
  onNavigate,
  firstLinkRef,
}: {
  nav: NavCategory[];
  pathname: string;
  onNavigate?: () => void;
  firstLinkRef?: React.Ref<HTMLAnchorElement>;
}) {
  const onHome = pathname === "/";
  return (
    <nav aria-label="Categories" className="px-3 py-4">
      <Link
        ref={firstLinkRef}
        href="/"
        className="nav-row"
        data-active={onHome ? "true" : undefined}
        aria-current={onHome ? "page" : undefined}
        onClick={onNavigate}
      >
        Home
      </Link>
      <p className="mono-label mt-5 mb-2 px-3 text-muted">Categories</p>
      <ul className="space-y-0.5">
        {nav.map((category) => {
          const exact = pathname === category.href;
          const inside = exact || pathname.startsWith(`${category.href}/`);
          return (
            <li key={category.id}>
              <Link
                href={category.href}
                className="nav-row"
                data-active={inside ? "true" : undefined}
                aria-current={exact ? "page" : inside ? "true" : undefined}
                onClick={onNavigate}
              >
                <span className="truncate">{category.name}</span>
                <span className="nav-count">
                  {category.count}
                  <span className="sr-only"> tools</span>
                </span>
              </Link>
              {inside ? (
                <ul className="mt-0.5 mb-2 space-y-0.5" aria-label={`${category.name} tools`}>
                  {category.tools.map(([title, href]) => (
                    <li key={href}>
                      <Link
                        href={href}
                        className="nav-sub"
                        aria-current={pathname === href ? "page" : undefined}
                        onClick={onNavigate}
                      >
                        {title}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
