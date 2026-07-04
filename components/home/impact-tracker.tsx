"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, BarChart3, CalendarClock, HandCoins, TrendingDown } from "lucide-react";
import { IMPACT_TRACKER } from "@/lib/policy-data";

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
  const healthLiability = useHealthGlide();
  const { statusQuo, optimized, reduction } = IMPACT_TRACKER.healthSavings;
  const glidePct = ((statusQuo - healthLiability) / (statusQuo - optimized)) * 100;
  const dividendT = (IMPACT_TRACKER.dividend.annualB / 1000).toFixed(1);

  return (
    <section className="border-y border-slate-200 bg-mist">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
            <BarChart3 className="h-4 w-4 text-blue-800" />
            The Plan, In Numbers
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            What the Plan Is Built to Deliver
          </h2>
          <p className="mt-3 text-sm text-slate-500">
            Projected figures from the AST/AHT Financial Reconciliation. Nothing
            here is in effect yet — these are the numbers the plan commits to,
            published so you can hold it to them.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {/* Citizen's Dividend — projected */}
          <div className="rounded-2xl border border-blue-200 bg-white p-8 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100">
                <HandCoins className="h-5 w-5 text-blue-800" />
              </span>
              <div>
                <h3 className="font-sans text-sm font-bold text-slate-800">
                  {IMPACT_TRACKER.dividend.label}
                </h3>
                <p className="text-xs text-slate-500">
                  {IMPACT_TRACKER.dividend.sublabel}
                </p>
              </div>
            </div>
            <p className="mt-6 font-serif text-3xl font-bold tabular-nums tracking-tight text-blue-900 sm:text-5xl">
              ${dividendT}T{" "}
              <span className="font-sans text-base font-semibold text-slate-500">
                a year, projected
              </span>
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-900">
              <CalendarClock className="h-3.5 w-3.5" />
              Proposed — begins in Phase 1 of the roadmap
            </div>
            <p className="mt-4 text-xs text-slate-500">
              The sales tax on groceries, rent, and utilities, rebated to every
              household in advance. Not welfare: your own money, returned before
              you ever spend a dime.
            </p>
            <Link
              href="/action"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-900 transition-all hover:gap-2.5"
            >
              See what your family would get back <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Health outlay savings */}
          <div className="rounded-2xl border border-red-200 bg-white p-8 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-100">
                <TrendingDown className="h-5 w-5 text-red-700" />
              </span>
              <div>
                <h3 className="font-sans text-sm font-bold text-slate-800">
                  {IMPACT_TRACKER.healthSavings.label}
                </h3>
                <p className="text-xs text-slate-500">
                  {IMPACT_TRACKER.healthSavings.sublabel}
                </p>
              </div>
            </div>
            <p className="mt-6 font-serif text-3xl font-bold tabular-nums tracking-tight text-red-800 sm:text-5xl">
              ${healthLiability.toFixed(2)}T
            </p>
            <div className="mt-5">
              <div className="flex justify-between text-[11px] font-semibold text-slate-500">
                <span>Today: ${statusQuo.toFixed(2)}T</span>
                <span>Under the AHT: ${optimized.toFixed(2)}T</span>
              </div>
              <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#b04a49] to-[#256abf] transition-[width]"
                  style={{ width: `${glidePct}%` }}
                />
              </div>
            </div>
            <p className="mt-4 text-xs text-slate-500">
              A permanent{" "}
              <span className="font-bold text-red-800">${reduction} Billion</span>{" "}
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
