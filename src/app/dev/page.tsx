import type { Metadata } from "next";
import { CategoryPage } from "@/components/CategoryPage";
import { toPublicUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Developer Tools",
  description:
    "Free developer utilities that stay on your device, including a JSON formatter, a UUID generator, online GUID generator, JWT decoder, cron expression generator, SQL formatter, XML formatter, and HTML formatter.",
  alternates: { canonical: toPublicUrl("/dev") },
};

export default function DevHubPage() {
  return <CategoryPage categoryId="dev" />;
}
