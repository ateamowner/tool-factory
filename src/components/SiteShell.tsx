import { AdSlot } from "@/components/AdSlot";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PaletteHost } from "@/components/PaletteHost";
import { Sidebar } from "@/components/Sidebar";
import { buildNav, toolCount } from "@/lib/nav";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const nav = buildNav();
  return (
    <div className="flex min-h-dvh flex-col">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header nav={nav} toolCount={toolCount()} />
      <div className="site-grid flex-1">
        <Sidebar nav={nav} />
        <div className="flex min-w-0 flex-col">
          <div className="flex-1">{children}</div>
          <AdSlot />
          <Footer />
        </div>
      </div>
      <PaletteHost />
    </div>
  );
}
