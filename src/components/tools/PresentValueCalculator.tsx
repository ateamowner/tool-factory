"use client";

import { useState } from "react";
import {
  COMPOUNDING_OPTIONS,
  CONTRIBUTION_FREQUENCY_OPTIONS,
  computePresentValue,
  formatUsd,
  type PvCompounding,
  type PvPaymentFrequency,
  type PvPaymentTiming,
} from "@/lib/present-value";

function parseAmount(value: string): number {
  const cleaned = value.replace(/,/g, "").trim();
  if (cleaned === "") return Number.NaN;
  return Number(cleaned);
}

export function PresentValueCalculator() {
  const [futureAmount, setFutureAmount] = useState("10000");
  const [ratePercent, setRatePercent] = useState("5");
  const [years, setYears] = useState("10");
  const [compounding, setCompounding] = useState<PvCompounding>("annual");
  const [payment, setPayment] = useState("");
  const [paymentFrequency, setPaymentFrequency] = useState<PvPaymentFrequency>("monthly");
  const [paymentTiming, setPaymentTiming] = useState<PvPaymentTiming>("end");

  const result = computePresentValue({
    futureAmount: parseAmount(futureAmount),
    ratePercent: parseAmount(ratePercent),
    years: parseAmount(years),
    compounding,
    payment: payment.trim() === "" ? 0 : parseAmount(payment),
    paymentFrequency,
    paymentTiming,
  });

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(16rem,0.8fr)]">
      <form
        className="space-y-4 rounded-2xl border border-line bg-card p-4 sm:p-6"
        onSubmit={(event) => event.preventDefault()}
      >
        <label className="block text-sm">
          <span className="mb-2 block text-xs text-muted">Future amount</span>
          <input
            type="text"
            inputMode="decimal"
            autoComplete="off"
            value={futureAmount}
            onChange={(event) => setFutureAmount(event.target.value)}
            className="input-field"
            placeholder="10000"
          />
          <span className="mt-2 block text-muted">
            The lump sum you expect to receive or need at the end. 0 is allowed if you enter a
            periodic payment.
          </span>
        </label>

        <label className="block text-sm">
          <span className="mb-2 block text-xs text-muted">Discount rate % (annual)</span>
          <input
            type="text"
            inputMode="decimal"
            autoComplete="off"
            value={ratePercent}
            onChange={(event) => setRatePercent(event.target.value)}
            className="input-field"
            placeholder="5"
          />
          <span className="mt-2 block text-muted">
            Nominal annual rate. 0% is allowed; must be 100% or less.
          </span>
        </label>

        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block text-sm">
            <span className="mb-2 block text-xs text-muted">Number of years</span>
            <input
              type="text"
              inputMode="decimal"
              autoComplete="off"
              value={years}
              onChange={(event) => setYears(event.target.value)}
              className="input-field"
              placeholder="10"
            />
          </label>
          <label className="block text-sm">
            <span className="mb-2 block text-xs text-muted">Compounding frequency</span>
            <select
              className="input-field"
              value={compounding}
              onChange={(event) => setCompounding(event.target.value as PvCompounding)}
            >
              {COMPOUNDING_OPTIONS.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <label className="block text-sm">
          <span className="mb-2 block text-xs text-muted">Periodic payment (optional)</span>
          <input
            type="text"
            inputMode="decimal"
            autoComplete="off"
            value={payment}
            onChange={(event) => setPayment(event.target.value)}
            className="input-field"
            placeholder="0"
          />
          <span className="mt-2 block text-muted">
            A level payment received each period over the same years. Leave blank or 0 for a
            lump sum only.
          </span>
        </label>

        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block text-sm">
            <span className="mb-2 block text-xs text-muted">Payment frequency</span>
            <select
              className="input-field"
              value={paymentFrequency}
              onChange={(event) => setPaymentFrequency(event.target.value as PvPaymentFrequency)}
            >
              {CONTRIBUTION_FREQUENCY_OPTIONS.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
          <fieldset>
            <legend className="mb-2 block text-xs text-muted">When paid</legend>
            <div className="grid grid-cols-2 gap-2">
              {(
                [
                  { id: "end", label: "End" },
                  { id: "beginning", label: "Start" },
                ] as const
              ).map((option) => (
                <label
                  key={option.id}
                  className="flex items-center justify-center gap-2 rounded-[10px] border border-line px-3 py-2 text-sm has-checked:border-mint/60 has-checked:bg-mint/10"
                >
                  <input
                    type="radio"
                    name="pv-payment-timing"
                    value={option.id}
                    checked={paymentTiming === option.id}
                    onChange={() => setPaymentTiming(option.id)}
                    className="accent-mint"
                  />
                  {option.label}
                </label>
              ))}
            </div>
          </fieldset>
        </div>
        <p className="text-sm leading-6 text-muted">
          End of period is an ordinary annuity (the usual default). Start of period is an
          annuity due. Daily uses 365 periods.
        </p>
        <p className="text-sm leading-6 text-muted">
          Numbers stay on this device. Nothing is uploaded, and there is no account.
        </p>
      </form>

      <aside
        className="h-fit rounded-2xl border border-line bg-card p-5 lg:sticky lg:top-24"
        aria-live="polite"
      >
        <h2 className="text-lg font-semibold">Present value results</h2>
        <dl className="mt-4 space-y-3 text-sm">
          <ResultRow
            label="Present value"
            value={result.valid && result.presentValue !== null ? formatUsd(result.presentValue) : "—"}
            emphasize
          />
          <ResultRow
            label="PV of future amount"
            value={
              result.valid && result.lumpSumPresentValue !== null
                ? formatUsd(result.lumpSumPresentValue)
                : "—"
            }
          />
          <ResultRow
            label="PV of payments"
            value={
              result.valid && result.paymentsPresentValue !== null
                ? formatUsd(result.paymentsPresentValue)
                : "—"
            }
          />
          <ResultRow
            label="Discount factor"
            value={
              result.valid && result.discountFactor !== null
                ? result.discountFactor.toLocaleString("en-US", { maximumFractionDigits: 6 })
                : "—"
            }
          />
          <ResultRow
            label="Total discounted"
            value={
              result.valid && result.discountAmount !== null ? formatUsd(result.discountAmount) : "—"
            }
          />
        </dl>

        {result.valid ? (
          <p className="mt-4 text-sm leading-6 text-text/90">{result.summary}</p>
        ) : null}

        {result.valid ? (
          <p className="mt-4 text-sm leading-6 text-muted">
            Educational estimate, not financial advice. Your discount rate is an assumption.
          </p>
        ) : (
          <p className="mt-4 text-sm leading-6 text-muted">
            {result.error ??
              "Enter a future amount or payment, a discount rate from 0% to 100%, and years greater than 0."}
          </p>
        )}
      </aside>

      {result.valid && result.steps.length > 0 ? (
        <div className="rounded-2xl border border-line bg-card p-4 sm:p-6 lg:col-span-2">
          <h2 className="text-sm font-semibold">Formula and steps</h2>
          <p className="mt-2 text-sm text-muted">PV = FV ÷ (1 + r/n)^(n × t)</p>
          <ol className="mt-4 space-y-3 text-sm">
            {result.steps.map((step) => (
              <li
                key={step.label}
                className="flex flex-col gap-1 border-b border-line/70 pb-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4"
              >
                <div>
                  <div className="font-medium">{step.label}</div>
                  <div className="font-mono text-xs text-muted">{step.formula}</div>
                </div>
                <div className="font-mono font-medium tabular-nums">{step.value}</div>
              </li>
            ))}
          </ol>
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
      <dd className={`font-mono font-medium tabular-nums ${emphasize ? "text-lg text-mint" : ""}`}>
        {value}
      </dd>
    </div>
  );
}
