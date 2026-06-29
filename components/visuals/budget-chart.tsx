"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { CORE_PARAMS } from "@/lib/policy-data";

/** Format $B amounts as friendly $T/$B strings. */
function fmt(amountB: number): string {
  const abs = Math.abs(amountB);
  const sign = amountB < 0 ? "−" : "+";
  if (abs >= 1000) {
    const t = abs / 1000;
    return `${sign}$${t.toFixed(t % 1 === 0 ? 0 : 2).replace(/\.?0+$/, "")}T`;
  }
  return `${sign}$${abs}B`;
}

const ROW_STYLE: Record<string, { caption: string; bar: string; text?: string }> = {
  Revenue: {
    caption: "What the two trusts bring in each year",
    bar: "bg-green-600",
  },
  "Legacy Costs": {
    caption: "Defense, interest on the debt, roads & bridges",
    bar: "bg-stone-400",
  },
  "AHT Costs": {
    caption: "Private family doctors + insurance vouchers",
    bar: "bg-sky-500",
  },
  "Citizen's Dividend": {
    caption: "Sales-tax rebate to every household",
    bar: "bg-amber-500",
  },
  "Net Balance": {
    caption: "Left over at the end of the year",
    bar: "bg-green-700",
    text: "text-green-800",
  },
};

/**
 * The national budget as an animated receipt: one big green bar of revenue,
 * three bars of spending, and the surplus left at the bottom.
 */
export function BudgetChart() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const rows = CORE_PARAMS.reconciliation;
  const max = Math.max(...rows.map((r) => Math.abs(r.amount)));

  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="space-y-5">
        {rows.map((row, i) => {
          const style = ROW_STYLE[row.category];
          const isNet = row.category === "Net Balance";
          const pct = (Math.abs(row.amount) / max) * 100;
          return (
            <div key={row.category} className={cn(isNet && "border-t border-dashed border-stone-300 pt-5")}>
              <div className="flex items-baseline justify-between gap-3">
                <div>
                  <span className={cn("text-sm font-bold text-stone-800", style?.text)}>
                    {isNet ? "Money left over" : row.category === "Revenue" ? "Money coming in" : row.category}
                  </span>
                  <span className="ml-2 hidden text-xs text-stone-500 sm:inline">
                    {style?.caption}
                  </span>
                </div>
                <span
                  className={cn(
                    "font-serif text-base font-bold tabular-nums",
                    row.amount >= 0 ? "text-green-700" : "text-stone-500",
                    isNet && "text-lg text-green-800"
                  )}
                >
                  {fmt(row.amount)}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-stone-500 sm:hidden">{style?.caption}</p>
              <div className="mt-2 h-4 w-full overflow-hidden rounded-full bg-stone-100">
                <div
                  className={cn(
                    "h-full rounded-full transition-all duration-1000 ease-out",
                    style?.bar
                  )}
                  style={{
                    width: mounted ? `${Math.max(pct, 2)}%` : "0%",
                    transitionDelay: `${i * 180}ms`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
      <p className="mt-6 text-xs leading-relaxed text-stone-500">
        Projected annual figures from the published AST/AHT Financial
        Reconciliation. The plan pays for the rebate, the doctors, and every
        promise the government already keeps — and still ends the year in
        the black.
      </p>
    </div>
  );
}
