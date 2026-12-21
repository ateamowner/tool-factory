import type { Metadata } from "next";
import { CategoryPage } from "@/components/CategoryPage";
import { hubTitle } from "@/lib/seo";
import { toPublicUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: hubTitle("home") },
  description:
    "Free household calculators that run in your browser, including a square footage calculator for rooms and shapes, a drywall calculator, an insulation calculator, a wallpaper calculator, a sod calculator, a flooring calculator, a CFM calculator for airflow and air changes, a fence calculator, a deck calculator, a BTU calculator for room heating and cooling, a stair calculator, a roofing calculator, a roof pitch calculator, a voltage drop calculator, a concrete calculator, a soft wash mix calculator, house sq-ft estimator, vinyl siding cleanability checker, and roof algae quiz.",
  alternates: { canonical: toPublicUrl("/home") },
};

export default function HomeHubPage() {
  return <CategoryPage categoryId="home" />;
}
