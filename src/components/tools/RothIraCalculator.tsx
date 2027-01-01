"use client";

import { useState } from "react";
import {
  IRS_SOURCE_LABEL,
  IRS_SOURCE_URL,
  computeRothIra,
  formatRothIraUsd as money,
  parseRothIraNumber as num,
} from "@/lib/roth-ira";

const DEFAULTS = {
  currentBalance: "10000",
  annualContribution: "7500",
  currentAge: "30",
  retirementAge: "65",
  returnPercent: "6",
};

type FieldKey = keyof typeof DEFAULTS;

export function RothIraCalculator() {
  const [values, setValues] = useState(DEFAULTS);

  const result = computeRothIra({
    currentBalance: num(values.currentBalance),
    annualContribution: num(values.annualContribution),
    currentAge: num(values.currentAge),
    retirementAge: num(values.retirementAge),
    returnPercent: num(values.returnPercent),
  });

  const field = (key: FieldKey, label: string, hint?: string) => (
    <label className="block text-sm">
      <span className="mb-2 block text-xs text-muted">{label}</span>
      <input
        type="text"
        inputMode="decimal"
        autoComplete="off"
        value={values[key]}
        onChange={(event) => setValues({ ...values, [key]: event.target.value })}
        className="input-field"
      />
      {hint ? <span className="mt-2 block text-xs leading-5 text-muted">{hint}</span> : null}
    </label>
  );

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(16rem,0.8fr)]">
      <form
        className="space-y-4 rounded-2xl border border-line bg-card p-4 sm:p-6"
        onSubmit={(event) => event.preventDefault()}
      >
        <div className="grid gap-3 sm:grid-cols-2">
          {field("currentBalance", "Current Roth IRA balance ($)")}
          {field("annualContribution", "Annual contribution ($)", "Same dollar amount each year.")}
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {field("currentAge", "Current age")}
          {field("retirementAge", "Retirement age")}
        </div>
        {field("returnPercent", "Expected annual return (%)")}
        <p className="text-sm leading-6 text-muted">
          The starting values are sample inputs, not recommendations or forecasts. Replace them with your own.
        </p>
        <p className="rounded-[12px] border border-line bg-surface p-3 text-sm leading-6 text-muted">
          Assumptions: the annual contribution goes in once, at the start of each year, and the balance
          compounds once a year at the same return. The contribution is not reduced if it is above the
          2027 IRS limit. Those years are marked so you can lower the amount.
        </p>
        <p className="rounded-[12px] border border-line bg-surface p-3 text-sm leading-6 text-muted">
          2027 IRA contribution limit: $7,500, plus a $1,100 catch-up at age 50 or older ($8,600).
          Source:{" "}
          <a className="text-mint underline" href={IRS_SOURCE_URL} rel="noopener noreferrer">
            {IRS_SOURCE_LABEL}
          </a>
          . Tax-free withdrawals depend on IRS qualification rules. This projection does not decide
          whether a withdrawal qualifies.
        </p>
      </form>

      <aside className="h-fit rounded-2xl border border-line bg-card p-5 lg:sticky lg:top-24" aria-live="polite">
        <h2 className="text-lg font-semibold">Roth IRA projection</h2>
        <dl className="mt-4 space-y-3 text-sm">
          <ResultRow label="Projected balance" value={result.valid ? money(result.projectedBalance) : "-"} emphasize />
          <ResultRow label="Total contributions" value={result.valid ? money(result.totalContributions) : "-"} />
          <ResultRow label="Estimated growth" value={result.valid ? money(result.totalGrowth) : "-"} />
          <ResultRow label="Years to retirement" value={result.valid ? String(result.yearsToRetirement) : "-"} />
        </dl>
        {result.valid && result.aboveLimitYears > 0 ? (
          <p className="mt-4 text-sm leading-6 text-muted">
            The annual contribution is above the 2027 IRS IRA limit in {result.aboveLimitYears}{" "}
            {result.aboveLimitYears === 1 ? "year" : "years"}. The projection still uses the amount you entered.
          </p>
        ) : null}
        <p className="mt-4 text-sm leading-6 text-muted">
          {result.valid
            ? "Educational estimate before fees and inflation. Tax-free withdrawals depend on IRS qualification rules. Not tax or investment advice."
            : result.error}
        </p>
      </aside>

      {result.valid ? (
        <div className="min-w-0 rounded-2xl border border-line bg-card p-4 sm:p-6 lg:col-span-2">
          <h2 className="text-sm font-semibold">Year-by-year breakdown</h2>
          <div className="mt-4 max-h-[32rem] overflow-auto" role="region" aria-label="Year-by-year Roth IRA breakdown" tabIndex={0}>
            <table className="w-full min-w-[36rem] text-left text-sm">
              <thead>
                <tr className="border-b border-line text-xs text-muted">
                  {["Year", "Age", "Contribution", "Growth", "Ending balance"].map((head) => (
                    <th key={head} scope="col" className="py-2 pr-3 font-medium">
                      {head}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {result.years.map((row) => (
                  <tr key={row.year} className="border-b border-line/70 font-mono tabular-nums">
                    <td className="py-2 pr-3">{row.year}</td>
                    <td className="py-2 pr-3">{row.age}</td>
                    <td className="py-2 pr-3">
                      {money(row.contribution)}
                      {row.aboveLimit ? <span className="mt-0.5 block text-xs text-muted">Above 2027 limit</span> : null}
                    </td>
                    <td className="py-2 pr-3">{money(row.growth)}</td>
                    <td className="py-2">{money(row.endingBalance)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function ResultRow({ label, value, emphasize = false }: { label: string; value: string; emphasize?: boolean }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <dt className="text-muted">{label}</dt>
      <dd className={"font-mono font-medium tabular-nums " + (emphasize ? "text-lg text-mint" : "")}>{value}</dd>
    </div>
  );
}
