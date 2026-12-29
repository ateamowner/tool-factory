"use client";

import { useState } from "react";
import {
  IRS_SOURCE_LABEL,
  IRS_SOURCE_URL,
  computeFourOhOneK,
  formatFourOhOneKUsd as money,
  parseFourOhOneKNumber as num,
} from "@/lib/401k";

const DEFAULTS = {
  currentAge: "35",
  retirementAge: "65",
  currentBalance: "25000",
  annualSalary: "65000",
  percent: "10",
  dollars: "6000",
  matchPercent: "50",
  matchCapPercent: "6",
  returnPercent: "6",
  raisePercent: "0",
};

type FieldKey = keyof typeof DEFAULTS;

const optional = (value: string) => (value.trim() === "" ? 0 : num(value));

export function FourOhOneKCalculator() {
  const [values, setValues] = useState(DEFAULTS);
  const [mode, setMode] = useState<"percent" | "dollars">("percent");

  const result = computeFourOhOneK({
    currentAge: num(values.currentAge),
    retirementAge: num(values.retirementAge),
    currentBalance: num(values.currentBalance),
    annualSalary: num(values.annualSalary),
    contributionMode: mode,
    contribution: num(mode === "percent" ? values.percent : values.dollars),
    matchPercent: optional(values.matchPercent),
    matchCapPercent: optional(values.matchCapPercent),
    returnPercent: num(values.returnPercent),
    raisePercent: optional(values.raisePercent),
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
          {field("currentAge", "Current age")}
          {field("retirementAge", "Retirement age")}
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {field("currentBalance", "Current 401(k) balance ($)")}
          {field("annualSalary", "Annual salary ($)")}
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block text-sm">
            <span className="mb-2 block text-xs text-muted">Enter my contribution as</span>
            <select
              value={mode}
              onChange={(event) => setMode(event.target.value === "dollars" ? "dollars" : "percent")}
              className="input-field"
            >
              <option value="percent">Percent of salary</option>
              <option value="dollars">Dollars per year</option>
            </select>
          </label>
          {mode === "percent"
            ? field("percent", "Employee contribution (% of salary)")
            : field("dollars", "Employee contribution ($ per year)", "Stays flat each year.")}
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {field("matchPercent", "Employer match (% of your contribution)", "50 means 50 cents per $1. Use 0 for no match.")}
          {field("matchCapPercent", "Match applies up to (% of salary)", "Only contributions up to this share of pay are matched.")}
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {field("returnPercent", "Expected annual return (%)")}
          {field("raisePercent", "Annual salary raise (%, optional)")}
        </div>
        <p className="text-sm leading-6 text-muted">
          The starting values are sample inputs, not recommendations or forecasts. Replace them with your own.
        </p>
        <p className="rounded-[12px] border border-line bg-surface p-3 text-sm leading-6 text-muted">
          Assumptions: contributions happen once a year. The full year of employee and employer money goes in at
          the start of each year, and the balance compounds once a year at the same return. Real plans usually
          deposit each paycheck, so this timing gives a somewhat higher result.
        </p>
        <p className="rounded-[12px] border border-line bg-surface p-3 text-sm leading-6 text-muted">
          Employee contributions are capped at the 2027 IRS limit: $25,500, plus $8,500 catch-up at age 50 or
          older, or $11,750 instead at ages 60 to 63. Source:{" "}
          <a className="text-mint underline" href={IRS_SOURCE_URL} rel="noopener noreferrer">
            {IRS_SOURCE_LABEL}
          </a>
          . These 2027 amounts are held flat for every year of the projection.
        </p>
      </form>

      <aside className="h-fit rounded-2xl border border-line bg-card p-5 lg:sticky lg:top-24" aria-live="polite">
        <h2 className="text-lg font-semibold">401(k) projection</h2>
        <dl className="mt-4 space-y-3 text-sm">
          <ResultRow label="Projected balance" value={result.valid ? money(result.projectedBalance) : "-"} emphasize />
          <ResultRow label="Total employee contributions" value={result.valid ? money(result.totalEmployee) : "-"} />
          <ResultRow label="Total employer match" value={result.valid ? money(result.totalEmployer) : "-"} />
          <ResultRow label="Estimated growth" value={result.valid ? money(result.totalGrowth) : "-"} />
          <ResultRow label="Years to retirement" value={result.valid ? String(result.workingYears) : "-"} />
        </dl>
        {result.valid && result.cappedYears > 0 ? (
          <p className="mt-4 text-sm leading-6 text-muted">
            Employee contributions were capped at the 2027 IRS limit in {result.cappedYears}{" "}
            {result.cappedYears === 1 ? "year" : "years"}.
          </p>
        ) : null}
        <p className="mt-4 text-sm leading-6 text-muted">
          {result.valid
            ? "Educational estimate before taxes, fees, and inflation. Not tax or investment advice."
            : result.error}
        </p>
      </aside>

      {result.valid ? (
        <div className="min-w-0 rounded-2xl border border-line bg-card p-4 sm:p-6 lg:col-span-2">
          <h2 className="text-sm font-semibold">Year-by-year breakdown</h2>
          <div className="mt-4 max-h-[32rem] overflow-auto" role="region" aria-label="Year-by-year 401(k) breakdown" tabIndex={0}>
            <table className="w-full min-w-[44rem] text-left text-sm">
              <thead>
                <tr className="border-b border-line text-xs text-muted">
                  {["Year", "Age", "Salary", "Employee", "Employer", "Growth", "Ending balance"].map((head) => (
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
                    <td className="py-2 pr-3">{money(row.salary)}</td>
                    <td className="py-2 pr-3">
                      {money(row.employee)}
                      {row.capped ? <span className="mt-0.5 block text-xs text-muted">Capped</span> : null}
                    </td>
                    <td className="py-2 pr-3">{money(row.employer)}</td>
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
