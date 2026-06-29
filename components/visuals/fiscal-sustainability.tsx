"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { FISCAL } from "@/lib/policy-data";

/** Format a $B amount as a friendly "$3.5T" / "$450B" string. */
function money(amountB: number): string {
  if (Math.abs(amountB) >= 1000) {
    const t = amountB / 1000;
    return `$${t.toFixed(t % 1 === 0 ? 0 : 2).replace(/\.?0+$/, "")}T`;
  }
  return `$${amountB}B`;
}

/** Reveal the bars once the section scrolls into view. */
function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setShown(true),
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, shown };
}

const OUT_SEGMENTS = [
  { key: "promises", label: "Promises kept", bar: "bg-stone-500" },
  { key: "health", label: "New health system", bar: "bg-sky-500" },
  { key: "rebate", label: "Your tax rebate", bar: "bg-amber-500" },
] as const;

export function FiscalSustainability() {
  const { ref, shown } = useReveal<HTMLDivElement>();

  const promisesTotal = FISCAL.promisesKept.reduce((s, p) => s + p.amount, 0);
  const healthTotal = FISCAL.newSystems[0].amount;
  const rebateTotal = FISCAL.newSystems[1].amount;

  // Everything is scaled against the revenue total so "Money In" fills the
  // track and the leftover sliver is, literally, the surplus.
  const scale = (b: number) => (b / FISCAL.revenue) * 100;
  const segWidths: Record<string, number> = {
    promises: scale(promisesTotal),
    health: scale(healthTotal),
    rebate: scale(rebateTotal),
  };

  return (
    <section className="border-y border-stone-200 bg-sand">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-stone-500">
            <ShieldCheck className="h-4 w-4 text-green-700" />
            A Sustainable Future — Without Breaking a Single Promise
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
            Every Promise Kept. The Debt Finally Falling.
          </h2>
          <p className="mt-4 leading-relaxed text-stone-600">
            The fear with any big reform is that something you were counting on
            gets cut to pay for it. This plan does the opposite. Social Security,
            the military, our veterans, the interest on the debt — all funded
            <span className="font-semibold text-stone-900"> in full</span>. The
            new private-market health system and your tax rebate are paid for on
            top of that. And for the first time in a generation, the year still
            ends with money left over to start paying the debt down.
          </p>
        </div>

        {/* The in-vs-out infographic */}
        <div
          ref={ref}
          className="mx-auto mt-12 max-w-3xl rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-9"
        >
          {/* Money coming in */}
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-sm font-bold text-stone-800">Money coming in</span>
            <span className="font-serif text-base font-bold tabular-nums text-green-700">
              {money(FISCAL.revenue)}
            </span>
          </div>
          <p className="mt-0.5 text-xs text-stone-500">
            A minority share of big-business growth + the sales tax — no income
            tax, no payroll tax
          </p>
          <div className="mt-2 h-6 w-full overflow-hidden rounded-full bg-stone-100">
            <div
              className="h-full rounded-full bg-green-600 transition-all duration-1000 ease-out"
              style={{ width: shown ? "100%" : "0%" }}
            />
          </div>

          {/* Money going out — stacked, same scale */}
          <div className="mt-7 flex items-baseline justify-between gap-3">
            <span className="text-sm font-bold text-stone-800">Money going out</span>
            <span className="font-serif text-base font-bold tabular-nums text-stone-600">
              {money(promisesTotal + healthTotal + rebateTotal)}
            </span>
          </div>
          <p className="mt-0.5 text-xs text-stone-500">
            Every existing promise, plus the new systems — all inside the same
            revenue, with nothing borrowed
          </p>
          {/* The track is tinted green; as spending fills in, the green
              remainder that's left over is, literally, the surplus. */}
          <div className="mt-2 flex h-6 w-full overflow-hidden rounded-full bg-green-100">
            {OUT_SEGMENTS.map((seg, i) => (
              <div
                key={seg.key}
                className={cn("h-full transition-all duration-1000 ease-out", seg.bar)}
                style={{
                  width: shown ? `${segWidths[seg.key]}%` : "0%",
                  transitionDelay: `${300 + i * 220}ms`,
                }}
              />
            ))}
          </div>

          {/* Legend */}
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-stone-600">
            {OUT_SEGMENTS.map((seg) => (
              <span key={seg.key} className="inline-flex items-center gap-1.5">
                <span className={cn("h-3 w-3 rounded-sm", seg.bar)} /> {seg.label}
              </span>
            ))}
            <span className="inline-flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-sm border border-green-600 bg-green-100" />{" "}
              Surplus
            </span>
          </div>

          {/* Surplus callout */}
          <div className="mt-6 flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4">
            <ArrowDownRight className="mt-0.5 h-5 w-5 shrink-0 text-green-700" />
            <p className="text-sm leading-relaxed text-stone-700">
              <span className="font-bold text-green-800">
                {money(FISCAL.surplus)} left over, every year.
              </span>{" "}
              The budget balances with room to spare — and that surplus is the
              first real money in decades aimed straight at paying down the
              national debt, instead of adding to it.
            </p>
          </div>
        </div>

        {/* Promises kept — receipts */}
        <div className="mx-auto mt-12 max-w-4xl">
          <h3 className="text-center text-sm font-bold uppercase tracking-wider text-stone-500">
            What stays exactly as promised — funded 100%
          </h3>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {FISCAL.promisesKept.map((p) => (
              <div
                key={p.label}
                className="flex items-start gap-3 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-600" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-bold text-stone-900">{p.label}</span>
                    <span className="font-serif text-sm font-bold tabular-nums text-green-700">
                      {money(p.amount)}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-stone-500">
                    {p.note}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Through-sunset reassurance */}
        <div className="mx-auto mt-10 max-w-2xl text-center">
          <p className="text-sm leading-relaxed text-stone-600">
            And nothing is switched off overnight. Over a careful ten-year
            transition, the old programs keep running side by side with the new
            ones and are funded straight through their sunset — no American ever
            falls through the gap between the system they have and the one
            replacing it.
          </p>
          <Link
            href="/roadmap"
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-green-800 hover:text-green-900"
          >
            See the ten-year transition <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
