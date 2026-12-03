"use client";

import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import type { NavCategory } from "@/lib/nav";
import { SidebarNav, normalizePath } from "@/components/SidebarNav";

/** Mobile (<1024px) hamburger + <dialog> drawer with the same nav as the sidebar. */
export function NavDrawer({ nav }: { nav: NavCategory[] }) {
  const pathname = normalizePath(usePathname());
  const dialogId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      firstLinkRef.current?.focus();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  function close() {
    setOpen(false);
  }

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        className="btn-ghost -ml-2 lg:hidden"
        aria-label="Open categories"
        aria-expanded={open}
        aria-controls={dialogId}
        onClick={() => setOpen(true)}
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="none">
          <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      </button>
      <dialog
        id={dialogId}
        ref={dialogRef}
        className="nav-drawer"
        aria-label="Categories"
        onClose={() => {
          setOpen(false);
          buttonRef.current?.focus();
        }}
        onClick={(event) => {
          // Clicks on the ::backdrop land on the dialog element itself.
          if (event.target === event.currentTarget) close();
        }}
      >
        {open ? (
          <div className="min-h-full">
            <div className="flex h-14 items-center justify-between border-b border-border px-3">
              <span className="mono-label text-muted">Browse tools</span>
              <button type="button" className="btn-ghost" aria-label="Close categories" onClick={close}>
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none">
                  <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
                </svg>
              </button>
            </div>
            <SidebarNav nav={nav} pathname={pathname} onNavigate={close} firstLinkRef={firstLinkRef} />
          </div>
        ) : null}
      </dialog>
    </>
  );
}
