import Link from "next/link";

export type Crumb = {
  name: string;
  href: string;
};

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-muted">
      {/* One line on every width; the current page truncates (full name is the H1 and in BreadcrumbList). */}
      <ol className="flex min-w-0 items-center gap-1.5 whitespace-nowrap">
        {items.map((item, index) => {
          const last = index === items.length - 1;
          return (
            <li key={item.href} className={last ? "flex min-w-0 items-center" : "flex shrink-0 items-center gap-1.5"}>
              {last ? (
                <span aria-current="page" className="truncate text-muted">
                  {item.name}
                </span>
              ) : (
                <Link className="inline-flex min-h-6 items-center text-text-2 hover:text-mint" href={item.href}>
                  {item.name}
                </Link>
              )}
              {!last ? (
                <span aria-hidden="true" className="text-faint">
                  /
                </span>
              ) : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
