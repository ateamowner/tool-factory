import Link from "next/link";
import { SITE_FOOTER_LINE, SITE_NAME } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="page-gutter content-col flex flex-col gap-2 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          <Link href="/" className="inline-flex min-h-11 items-center text-text-2 hover:text-text">
            {SITE_NAME}
          </Link>
        </p>
        <p>{SITE_FOOTER_LINE}</p>
      </div>
    </footer>
  );
}
