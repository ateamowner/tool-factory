"use client";

import { usePathname } from "next/navigation";
import type { NavCategory } from "@/lib/nav";
import { SidebarNav, normalizePath } from "@/components/SidebarNav";

/** Desktop (≥1024px) sticky sidebar. Active state is rendered into the static HTML. */
export function Sidebar({ nav }: { nav: NavCategory[] }) {
  const pathname = normalizePath(usePathname());
  return (
    <aside className="site-sidebar" aria-label="Tool categories">
      <SidebarNav nav={nav} pathname={pathname} />
    </aside>
  );
}
