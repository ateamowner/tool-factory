import type { Metadata } from "next";
import { CategoryPage } from "@/components/CategoryPage";
import { hubTitle } from "@/lib/seo";
import { toPublicUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: hubTitle("finance") },
  description:
    "Free finance calculators that run in your browser, including a tip calculator, a future value calculator, a discount calculator, a percent off calculator, a CD rate calculator, a markup calculator, a straight line depreciation calculator, a purchasing power calculator, a balance transfer calculator, a student loan refinance calculator, a break even sales calculator, a bottleneck calculator, an overtime calculator, a time card calculator, an APR calculator, a VAT number validator, a monthly budget template, a prorated rent calculator, a cap rate calculator, a 403b calculator, a credit utilization calculator, a real estate commission calculator, a refinance calculator auto loan, a mortgage recast calculator, an emergency fund calculator, a paycheck calculator hourly, and a stock average calculator for weighted average cost.",
  alternates: { canonical: toPublicUrl("/finance") },
};

export default function FinanceHubPage() {
  return <CategoryPage categoryId="finance" />;
}
