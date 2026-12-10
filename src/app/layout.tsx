import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Inter } from "next/font/google";
import type { ReactNode } from "react";
import { CompanyClickTracker } from "@/components/CompanyClickTracker";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { SiteShell } from "@/components/SiteShell";
import { HOME_TITLE, PUBLIC_SITE_ORIGIN, SITE_NAME, SITE_TAGLINE } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  adjustFontFallback: true,
  variable: "--font-inter",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  display: "swap",
  weight: ["400"],
  adjustFontFallback: true,
  variable: "--font-ibm-plex-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(`${PUBLIC_SITE_ORIGIN}/`),
  title: {
    default: HOME_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_TAGLINE,
  // Throwaway preview builds (NEXT_PUBLIC_PREVIEW=1) are noindex; canonicals
  // still point at https://ateamkit.com. Production keeps index/follow.
  robots:
    process.env.NEXT_PUBLIC_PREVIEW === "1"
      ? { index: false, follow: false }
      : { index: true, follow: true },
  verification: {
    google: "Urq7-yZjZBOa1c8_QhfoGBXEy4ZuTg0_HN3vD-N5cIQ",
  },
};

export const viewport: Viewport = {
  themeColor: "#07080A",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${ibmPlexMono.variable}`}>
      <body className={`${inter.className} antialiased`}>
        <SiteShell>{children}</SiteShell>
        <GoogleAnalytics />
        <CompanyClickTracker />
      </body>
    </html>
  );
}
