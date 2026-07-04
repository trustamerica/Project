"use client";

import { useState } from "react";
import { ArrowDown, ArrowRight, Calculator, ShieldAlert } from "lucide-react";
import { formatUSD } from "@/lib/utils";
import { CORE_PARAMS } from "@/lib/policy-data";

export function CppCalculator() {
  const [salary, setSalary] = useState(50_000);
  const [premium, setPremium] = useState(15_000);

  const baseline = salary + premium;
  const clawback =
    premium *
    (1 + CORE_PARAMS.cpp.unjustEnrichmentRate + CORE_PARAMS.cpp.punitiveSurcharge) -
    premium; // penalty over and above returning the savings

  return (
    <section className="rounded-2xl border border-blue-200 bg-blue-50/60 p-6 sm:p-8">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100">
          <Calculator className="h-5 w-5 text-blue-800" />
        </span>
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            What Would Your Raise Be?
          </h2>
          <p className="text-xs text-slate-500">
            See the Compensation Preservation Protocol (CPP) work for your own paycheck
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        {/* Inputs */}
        <div className="space-y-7">
          <div>
            <div className="flex items-baseline justify-between">
              <label htmlFor="cpp-salary" className="text-sm font-semibold text-slate-700">
                Your current cash salary
              </label>
              <span className="font-serif text-sm font-bold text-slate-900">
                {formatUSD(salary)}
              </span>
            </div>
            <input
              id="cpp-salary"
              type="range"
              min={20_000}
              max={250_000}
              step={1_000}
              value={salary}
              onChange={(e) => setSalary(Number(e.target.value))}
              className="mt-3 w-full accent-blue-800"
            />
            <div className="mt-1 flex justify-between text-[10px] text-slate-400">
              <span>$20k</span>
              <span>$250k</span>
            </div>
          </div>

          <div>
            <div className="flex items-baseline justify-between">
              <label htmlFor="cpp-premium" className="text-sm font-semibold text-slate-700">
                Employer health premium (paid behind the scenes)
              </label>
              <span className="font-serif text-sm font-bold text-slate-900">
                {formatUSD(premium)}
              </span>
            </div>
            <input
              id="cpp-premium"
              type="range"
              min={0}
              max={40_000}
              step={500}
              value={premium}
              onChange={(e) => setPremium(Number(e.target.value))}
              className="mt-3 w-full accent-red-700"
            />
            <div className="mt-1 flex justify-between text-[10px] text-slate-400">
              <span>$0</span>
              <span>$40k</span>
            </div>
            <p className="mt-2 text-xs text-slate-500">
              The US average employer contribution is ≈ $15,000/year for family
              coverage — money you earn but never see in your paycheck.
            </p>
          </div>
        </div>

        {/* Output */}
        <div className="flex flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <div className="flex-1 text-center">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Today
              </p>
              <p className="mt-1.5 font-serif text-xl font-bold text-slate-700">
                {formatUSD(salary)}
              </p>
              <p className="text-[10px] text-slate-400">
                + {formatUSD(premium)} hidden premium
              </p>
            </div>
            <ArrowRight className="h-5 w-5 shrink-0 text-blue-800" />
            <div className="flex-1 rounded-lg border border-blue-300 bg-blue-50 px-3 py-3 text-center">
              <p className="text-[10px] font-bold uppercase tracking-wider text-blue-900">
                Your New Cash Wage
              </p>
              <p className="mt-1.5 font-serif text-2xl font-bold text-blue-900">
                {formatUSD(baseline)}
              </p>
              <p className="text-[10px] text-blue-800">
                an immediate {formatUSD(premium)} raise
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-3 border-t border-slate-200 pt-5 text-sm">
            <p className="text-slate-600">
              <span className="font-bold text-slate-900">Year 0 — Total Comp Freeze:</span>{" "}
              the OTV certifies your Total Compensation Load at{" "}
              <span className="font-semibold text-slate-900">{formatUSD(baseline)}</span>.
            </p>
            <p className="text-slate-600">
              <span className="font-bold text-slate-900">Year 1 — Mandatory Conversion:</span>{" "}
              private premiums are abolished; the Fair Labor Standards Act makes
              the certified baseline your new minimum cash salary. Your
              employer&rsquo;s costs don&rsquo;t change a penny:{" "}
              <span className="font-semibold text-slate-900">$0</span> net.
            </p>
          </div>

          <div className="mt-5 flex items-start gap-3 rounded-lg border border-amber-300 bg-amber-50 p-4">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
            <p className="text-xs leading-relaxed text-amber-900">
              <span className="font-bold">The Wage Clawback Clause:</span> an
              employer who pockets your {formatUSD(premium)} instead faces the
              Unjust Enrichment Tax — 100% of retained savings plus a 20%
              punitive surcharge, a{" "}
              <span className="font-bold">{formatUSD(premium + clawback)}</span>{" "}
              penalty. It is mathematically more expensive to steal the savings
              than to pay you.
            </p>
          </div>

          <div className="mt-5 flex items-center gap-2 text-xs text-slate-500">
            <ArrowDown className="h-3.5 w-3.5 text-blue-800" />
            Plus: your monthly Citizen&rsquo;s Dividend covers the sales tax on
            groceries, rent, and utilities — paid before you spend a dime.
          </div>
        </div>
      </div>
    </section>
  );
}
