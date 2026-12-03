import type { Metadata } from "next";
import { CategoryPage } from "@/components/CategoryPage";
import { hubTitle } from "@/lib/seo";
import { toPublicUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: hubTitle("convert") },
  description:
    "Free converters that run in your browser, including a CSV to Excel converter, a JSON to CSV converter, a cubic yard calculator, a millimeters to inches calculator, a watts to amps calculator, a PNG to JPG converter, Excel to PDF, HEIC to PNG, and HEIC to PDF. Nothing is uploaded.",
  alternates: { canonical: toPublicUrl("/convert") },
};

export default function ConvertHubPage() {
  return <CategoryPage categoryId="convert" />;
}
