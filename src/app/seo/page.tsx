import type { Metadata } from "next";
import { CategoryPage } from "@/components/CategoryPage";
import { hubTitle } from "@/lib/seo";
import { toPublicUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: hubTitle("seo") },
  description:
    "Free SEO and campaign tools in your browser, including a CPM calculator, a domain age checker, schema markup validator, schema checker, robots.txt builder, robot.txt generator, and UTM builder.",
  alternates: { canonical: toPublicUrl("/seo") },
};

export default function SeoHubPage() {
  return <CategoryPage categoryId="seo" />;
}
