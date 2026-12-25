"use client";

import { useState } from "react";
import {
  COMPOUNDING_OPTIONS,
  computeApy,
  formatPercent,
  formatUsd,
  isApyCompounding,
  parseApyNumber,
  type ApyCompounding,
} from "@/lib/apy";

export function ApyCalculator() {
  const [apr, setApr] = useState("5");
  const [compounding, setCompounding] = useState<ApyCompounding>("monthly");
  const [principal, setPrincipal] = useState("10000");

  const principalBlank = principal.trim() === "";
  const parsedPrincipal = principalBlank ? null : parseApyNumber(principal);
  const result = computeApy({
    aprPercent: apr.trim() === "" ? Number.NaN : parseApyNumber(apr),
    compounding,
    principal: parsedPrincipal,
  });

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(16rem,0.8fr)]">
      <form
        className="space-y-4 rounded-2xl border border-line bg-card p-4 sm:p-6"
        onSubmit={(event) => event.preventDefault()}
      >
        <label className="block text-sm">
          <span className="mb-2 block text-xs text-muted">APR %</span>
          <input
            type="text"
            inputMode="decimal"
            autoComplete="off"
            value={apr}
            onChange={(event) => setApr(event.target.value)}
            className="input-field"
            placeholder="5"
          />
          <span className="mt-2 block text-muted">
            The nominal annual rate, before compounding. 0% is allowed.
          </span>
        </label>

        <label className="block text-sm">
          <span className="mb-2 block text-xs text-muted">Compounding frequency</span>
          <select
            value={compounding}
            onChange={(event) => {
              const next = event.target.value;
              if (isApyCompounding(next)) setCompounding(next);
            }}
            className="input-field"
          >
            {COMPOUNDING_OPTIONS.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
          <span className="mt-2 block text-muted">
            Daily uses 365 periods a year. Continuous uses APY = e^r - 1.
          </span>
        </label>

        <label className="block text-sm">
          <span className="mb-2 block text-xs text-muted">Starting balance (optional)</span>
          <input
            type="text"
            inputMode="decimal"
            autoComplete="off"
            value={principal}
            onChange={(event) => setPrincipal(event.target.value)}
            className="input-field"
            placeholder="10000"
          />
          <span className="mt-2 block text-muted">
            Used only to show interest earned and the balance after one year. Leave blank to see APY alone.
          </span>
        </label>

        <p className="text-sm leading-6 text-muted">
          Numbers stay on this device. Nothing is uploaded, and there is no account.
        </p>
      </form>

      <aside
        className="h-fit rounded-2xl border border-line bg-card p-5 lg:sticky lg:top-24"
        aria-live="polite"
      >
        <h2 className="text-lg font-semibold">APY results</h2>
        <dl className="mt-4 space-y-3 text-sm">
          <ResultRow
            label="APY"
            value={result.valid && result.apyPercent !== null ? formatPercent(result.apyPercent) : "-"}
            emphasize
          />
          <ResultRow
            label="APR entered"
            value={result.valid && result.aprPercent !== null ? formatPercent(result.aprPercent) : "-"}
          />
          <ResultRow
            label="Periodic rate"
            value={
              result.valid && result.periodicRatePercent !== null
                ? formatPercent(result.periodicRatePercent, 4)
                : result.valid && result.compounding === "continuous"
                  ? "Continuous"
                  : "-"
            }
          />
          <ResultRow
            label="One-year growth factor"
            value={
              result.valid && result.growthFactor !== null
                ? result.growthFactor.toLocaleString("en-US", {
                    minimumFractionDigits: 6,
                    maximumFractionDigits: 6,
                  })
                : "-"
            }
          />
          <ResultRow
            label="Interest in one year"
            value={
              result.valid && result.interestEarned !== null ? formatUsd(result.interestEarned) : "-"
            }
          />
          <ResultRow
            label="Balance after one year"
            value={
              result.valid && result.endingBalance !== null ? formatUsd(result.endingBalance) : "-"
            }
          />
        </dl>

        {result.valid && result.apyPercent !== null && result.aprPercent !== null ? (
          <p className="mt-4 text-sm leading-6 text-text/90">
            {result.compounding === "annual"
              ? "With annual compounding, APY equals the APR."
              : `APY is ${formatPercent(result.apyPercent)}, compared with the ${formatPercent(result.aprPercent)} APR, because interest compounds during the year.`}
          </p>
        ) : null}

        {result.error ? (
          <p className="mt-4 text-sm leading-6 text-muted">{result.error}</p>
        ) : (
          <p className="mt-4 text-sm leading-6 text-muted">
            Educational estimate, not financial advice. Posted rates, fees, and day-count rules can differ.
          </p>
        )}
      </aside>

      {result.valid && result.apyPercent !== null ? (
        <div className="rounded-2xl border border-line bg-card p-4 sm:p-6 lg:col-span-2">
          <h2 className="text-sm font-semibold">Formula steps</h2>
          {result.compounding === "continuous" ? (
            <p className="mt-2 text-sm leading-6 text-muted">
              APY = e^r - 1, where r is the APR as a decimal. Here r ={" "}
              {((result.aprPercent ?? 0) / 100).toLocaleString("en-US", { maximumFractionDigits: 6 })}
              , so the growth factor is{" "}
              {result.growthFactor?.toLocaleString("en-US", { maximumFractionDigits: 8 })} and APY ={" "}
              {formatPercent(result.apyPercent, 4)}.
            </p>
          ) : (
            <p className="mt-2 text-sm leading-6 text-muted">
              APY = (1 + r/n)^n - 1. Here r ={" "}
              {((result.aprPercent ?? 0) / 100).toLocaleString("en-US", { maximumFractionDigits: 6 })}{" "}
              and n = {result.periodsPerYear}. The periodic rate is{" "}
              {result.periodicRatePercent !== null ? formatPercent(result.periodicRatePercent, 6) : "-"}.
              The growth factor (1 + r/n)^n is{" "}
              {result.growthFactor?.toLocaleString("en-US", { maximumFractionDigits: 8 })}, so APY ={" "}
              {formatPercent(result.apyPercent, 4)}.
            </p>
          )}
        </div>
      ) : null}
    </div>
  );
}

function ResultRow({
  label,
  value,
  emphasize = false,
}: {
  label: string;
  value: string;
  emphasize?: boolean;
}) {
  return (
    <div className="flex items-start justify-between gap-4">
      <dt className="text-muted">{label}</dt>
      <dd className={"font-mono font-medium tabular-nums " + (emphasize ? "text-lg text-mint" : "")}>
        {value}
      </dd>
    </div>
  );
}
