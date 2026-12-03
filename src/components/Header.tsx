import Link from "next/link";
import type { NavCategory } from "@/lib/nav";
import { NavDrawer } from "@/components/NavDrawer";
import { PaletteTrigger } from "@/components/PaletteTrigger";

/** 56 px solid header. Server component: does not import the tool catalog. */
export function Header({ nav, toolCount }: { nav: NavCategory[]; toolCount: number }) {
  return (
    <header className="site-header">
      <div className="flex h-full items-center gap-3 px-4 sm:px-6 lg:px-8">
        <NavDrawer nav={nav} />
        <Link
          href="/"
          className="inline-flex min-h-11 shrink-0 items-center text-[17px] font-semibold tracking-tight"
        >
          <span className="text-text">Tool</span>&nbsp;<span className="text-mint">Factory</span>
        </Link>
        <div className="hidden flex-1 justify-center sm:flex">
          <PaletteTrigger variant="header" count={toolCount} />
        </div>
        <div className="ml-auto sm:hidden">
          <PaletteTrigger variant="icon" count={toolCount} />
        </div>
        <div className="hidden w-[7.5rem] shrink-0 sm:block lg:w-0" aria-hidden="true" />
      </div>
    </header>
  );
}
