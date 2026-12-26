"use client";

import { useMemo, useState } from "react";
import { computeNpv, formatUsd, parseCashFlowSeries } from "@/lib/npv";

const DEFAULT_FLOWS = "-10000\n3000\n4000\n5000";

export function NpvCalculator() {
  const [rate, setRate] = useState("10");
  const [flows, setFlows] = useState(DEFAULT_FLOWS);

  const parsedFlows = useMemo(() => parseCashFlowSeries(flows), [flows]);
  const parsedRate = Number(rate.replace(/,/g, "").trim());
  const result = parsedFlows.ok
    ? computeNpv(rate.trim() === "" ? Number.NaN : parsedRate, parsedFlows.values)
    : null;
  const error = !parsedFlows.ok ? parsedFlows.error : result && !result.valid ? result.error : null;

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(16rem,0.8fr)]">
      <form
        className="space-y-4 rounded-2xl border border-line bg-card p-4 sm:p-6"
        onSubmit={(event) => event.preventDefault()}
      >
        <label className="block text-sm">
          <span className="mb-2 block text-xs text-muted">Discount rate % per period</span>
          <input
            type="text"
            inputMode="decimal"
            autoComplete="off"
            value={rate}
            onChange={(event) => setRate(event.target.value)}
            className="input-field"
            placeholder="10"
          />
          <span className="mt-2 block text-muted">
            The rate for one period of your cash-flow list. If each line is a year, enter the annual rate. 0% is allowed.
          </span>
        </label>

        <label className="block text-sm">
          <span className="mb-2 block text-xs text-muted">Cash flows, one per line</span>
          <textarea
            value={flows}
            onChange={(event) => setFlows(event.target.value)}
            className="input-field min-h-40 font-mono"
            spellCheck={false}
            placeholder={"-10000\n3000\n4000\n5000"}
          />
          <span className="mt-2 block text-muted">
            The first line is period 0, today, and is not discounted. Later lines are periods 1, 2, 3, and so on.
            Use a minus sign for money going out, such as an initial investment.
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
        <h2 className="text-lg font-semibold">NPV results</h2>
        <dl className="mt-4 space-y-3 text-sm">
          <ResultRow
            label="Net present value"
            value={result?.valid && result.npv !== null ? formatUsd(result.npv) : "—"}
            emphasize
          />
          <ResultRow
            label="PV of later cash flows"
            value={
              result?.valid && result.futurePresentValue !== null
                ? formatUsd(result.futurePresentValue)
                : "—"
            }
          />
          <ResultRow
            label="Undiscounted total"
            value={
              result?.valid && result.undiscountedTotal !== null
                ? formatUsd(result.undiscountedTotal)
                : "—"
            }
          />
          <ResultRow
            label="Cash flows counted"
            value={result?.valid ? String(result.periods.length) : "—"}
          />
        </dl>

        {result?.valid && result.npv !== null ? (
          <p className="mt-4 text-sm leading-6 text-text/90">
            {result.npv > 0
              ? "NPV is positive: the discounted later cash flows more than offset the period 0 amount, at this discount rate."
              : result.npv < 0
                ? "NPV is negative: the discounted later cash flows do not offset the period 0 amount, at this discount rate."
                : "NPV is zero: the discounted cash flows exactly offset each other, at this discount rate."}
          </p>
        ) : null}

        {error ? (
          <p className="mt-4 text-sm leading-6 text-muted">{error}</p>
        ) : (
          <p className="mt-4 text-sm leading-6 text-muted">
            Educational estimate, not financial advice. The discount rate is your assumption.
          </p>
        )}
      </aside>

      {result?.valid ? (
        <div className="rounded-2xl border border-line bg-card p-4 sm:p-6 lg:col-span-2">
          <h2 className="text-sm font-semibold">Per-period present value</h2>
          <p className="mt-2 text-sm text-muted">
            PV of period t = CF_t ÷ (1 + r)^t. Period 0 stays as entered.
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[28rem] text-left text-sm">
              <thead>
                <tr className="border-b border-line text-xs text-muted">
                  <th className="py-2 pr-3 font-medium">Period</th>
                  <th className="py-2 pr-3 font-medium">Cash flow</th>
                  <th className="py-2 pr-3 font-medium">Discount factor</th>
                  <th className="py-2 font-medium">Present value</th>
                </tr>
              </thead>
              <tbody>
                {result.periods.map((row) => (
                  <tr key={row.period} className="border-b border-line/70">
                    <td className="py-2 pr-3 font-mono tabular-nums">{row.period}</td>
                    <td className="py-2 pr-3 font-mono tabular-nums">{formatUsd(row.cashFlow)}</td>
                    <td className="py-2 pr-3 font-mono tabular-nums">
                      {row.discountFactor.toLocaleString("en-US", { maximumFractionDigits: 6 })}
                    </td>
                    <td className="py-2 font-mono tabular-nums">{formatUsd(row.presentValue)}</td>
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
