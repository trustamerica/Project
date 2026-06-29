import { HandCoins } from "lucide-react";

/**
 * "Your paycheck, before and after" — the most relatable graphic on the site.
 * Two horizontal pay-stub bars: today's paycheck with chunks carved out,
 * versus the plan's paycheck, whole.
 */
export function PaycheckVisual() {
  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-7">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-stone-500">
        Your paycheck
      </p>

      {/* Today */}
      <div className="mt-5">
        <div className="flex items-baseline justify-between">
          <span className="text-sm font-semibold text-stone-700">Today</span>
          <span className="text-xs text-stone-500">you keep ~70¢ of every $1</span>
        </div>
        <div className="mt-2 flex h-9 w-full overflow-hidden rounded-lg">
          <div className="animate-grow-x flex w-[70%] items-center justify-center bg-green-600 text-[11px] font-bold text-white">
            Take-home
          </div>
          <div
            className="animate-grow-x flex w-[22%] items-center justify-center bg-rose-400 text-[11px] font-bold text-white"
            style={{ animationDelay: "0.15s" }}
          >
            Income tax
          </div>
          <div
            className="animate-grow-x flex w-[8%] items-center justify-center bg-amber-400 text-[10px] font-bold text-amber-950"
            style={{ animationDelay: "0.3s" }}
          >
            FICA
          </div>
        </div>
      </div>

      {/* Under the plan */}
      <div className="mt-6">
        <div className="flex items-baseline justify-between">
          <span className="text-sm font-semibold text-stone-700">Under the plan</span>
          <span className="text-xs font-semibold text-green-800">you keep all of it</span>
        </div>
        <div className="mt-2 h-9 w-full overflow-hidden rounded-lg">
          <div
            className="animate-grow-x flex h-full w-full items-center justify-center bg-green-600 text-[11px] font-bold text-white"
            style={{ animationDelay: "0.45s" }}
          >
            100% take-home
          </div>
        </div>
        <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-green-300 bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-900">
          <HandCoins className="h-3.5 w-3.5" />
          Plus a monthly rebate on the necessities
        </div>
      </div>

      <p className="mt-5 text-xs leading-relaxed text-stone-500">
        Same job, same salary — no tax taken out. A sales tax applies when you
        spend, and a monthly rebate returns it on the necessities of life like
        groceries and rent before you ever pay it.
      </p>
    </div>
  );
}
