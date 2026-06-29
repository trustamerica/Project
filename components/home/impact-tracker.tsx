"use client";

import { useEffect, useRef, useState } from "react";
import { Activity, HandCoins, TrendingDown } from "lucide-react";
import { IMPACT_TRACKER } from "@/lib/policy-data";

/** Live ticking counter of total Citizen's Dividends distributed (mockup). */
function useDividendTicker() {
  const [amount, setAmount] = useState<number>(IMPACT_TRACKER.dividend.baseAmount);
  const start = useRef<number | null>(null);

  useEffect(() => {
    let frame: number;
    const tick = (t: number) => {
      if (start.current === null) start.current = t;
      const elapsed = (t - start.current) / 1000;
      setAmount(
        IMPACT_TRACKER.dividend.baseAmount +
          elapsed * IMPACT_TRACKER.dividend.perSecond
      );
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return amount;
}

/** Animate the health liability from the status quo down to the AHT figure. */
function useHealthGlide(durationMs = 4000) {
  const { statusQuo, optimized } = IMPACT_TRACKER.healthSavings;
  const [value, setValue] = useState<number>(statusQuo);
  const start = useRef<number | null>(null);

  useEffect(() => {
    let frame: number;
    const tick = (t: number) => {
      if (start.current === null) start.current = t;
      const p = Math.min((t - start.current) / durationMs, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(statusQuo - (statusQuo - optimized) * eased);
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [durationMs, statusQuo, optimized]);

  return value;
}

export function ImpactTracker() {
  const dividends = useDividendTicker();
  const healthLiability = useHealthGlide();
  const { statusQuo, optimized, reduction } = IMPACT_TRACKER.healthSavings;
  const glidePct = ((statusQuo - healthLiability) / (statusQuo - optimized)) * 100;

  return (
    <section className="border-y border-stone-200 bg-sand">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-stone-500">
            <Activity className="animate-ticker h-4 w-4 text-green-700" />
            Live Impact Tracker
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
            Watch the Difference Add Up
          </h2>
          <p className="mt-3 text-sm text-stone-500">
            Projected figures from the AST/AHT Financial Reconciliation,
            shown as live counters so you can see the plan working.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {/* Citizen's Dividend ticker */}
          <div className="rounded-2xl border border-green-200 bg-white p-8 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100">
                <HandCoins className="h-5 w-5 text-green-700" />
              </span>
              <div>
                <h3 className="font-sans text-sm font-bold text-stone-800">
                  {IMPACT_TRACKER.dividend.label}
                </h3>
                <p className="text-xs text-stone-500">
                  {IMPACT_TRACKER.dividend.sublabel}
                </p>
              </div>
            </div>
            <p
              className="mt-6 font-serif text-3xl font-bold tabular-nums tracking-tight text-green-800 sm:text-5xl"
              aria-live="off"
            >
              ${Math.floor(dividends).toLocaleString("en-US")}
            </p>
            <p className="mt-4 text-xs text-stone-500">
              That&rsquo;s ≈ ${Math.round(IMPACT_TRACKER.dividend.perSecond).toLocaleString()}{" "}
              every second — the sales tax on groceries, rent, and utilities
              rebated to every household in advance. Not welfare: your own money,
              returned before you ever spend a dime.
            </p>
          </div>

          {/* Health outlay savings */}
          <div className="rounded-2xl border border-sky-200 bg-white p-8 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-sky-100">
                <TrendingDown className="h-5 w-5 text-sky-700" />
              </span>
              <div>
                <h3 className="font-sans text-sm font-bold text-stone-800">
                  {IMPACT_TRACKER.healthSavings.label}
                </h3>
                <p className="text-xs text-stone-500">
                  {IMPACT_TRACKER.healthSavings.sublabel}
                </p>
              </div>
            </div>
            <p className="mt-6 font-serif text-3xl font-bold tabular-nums tracking-tight text-sky-800 sm:text-5xl">
              ${healthLiability.toFixed(2)}T
            </p>
            <div className="mt-5">
              <div className="flex justify-between text-[11px] font-semibold text-stone-500">
                <span>Today: ${statusQuo.toFixed(2)}T</span>
                <span>Under the AHT: ${optimized.toFixed(2)}T</span>
              </div>
              <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-stone-200">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-sky-600 to-green-600 transition-[width]"
                  style={{ width: `${glidePct}%` }}
                />
              </div>
            </div>
            <p className="mt-4 text-xs text-stone-500">
              A permanent{" "}
              <span className="font-bold text-sky-800">${reduction} Billion</span>{" "}
              yearly saving on the nation&rsquo;s healthcare bill — won through
              competition and transparent pricing, not rationing, and put toward
              paying down the National Debt.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
