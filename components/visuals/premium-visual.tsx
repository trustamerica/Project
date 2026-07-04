import { HeartPulse } from "lucide-react";

/**
 * "Your health coverage, before and after" — the healthcare counterpart to the
 * paycheck graphic. Today: one bloated premium that bundles routine care,
 * specialists, and paperwork together. Under the plan: everyday care is $0 with
 * your own family doctor, and insurance covers only the big stuff — so the
 * premium falls about 40%.
 */
export function PremiumVisual() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
        Your health coverage
      </p>

      {/* Today */}
      <div className="mt-5">
        <div className="flex items-baseline justify-between">
          <span className="text-sm font-semibold text-slate-700">Today</span>
          <span className="text-xs text-slate-500">~$15,000/yr, everything bundled</span>
        </div>
        <div className="mt-2 flex h-9 w-full overflow-hidden rounded-lg">
          <div className="animate-grow-x flex w-[38%] items-center justify-center bg-[#b6605e] text-[11px] font-bold text-white">
            Routine visits
          </div>
          <div
            className="animate-grow-x flex w-[40%] items-center justify-center bg-[#8c3a39] text-[11px] font-bold text-white"
            style={{ animationDelay: "0.15s" }}
          >
            Big stuff
          </div>
          <div
            className="animate-grow-x flex w-[22%] items-center justify-center bg-slate-400 text-[10px] font-bold text-white"
            style={{ animationDelay: "0.3s" }}
          >
            Paperwork
          </div>
        </div>
      </div>

      {/* Under the plan */}
      <div className="mt-6">
        <div className="flex items-baseline justify-between">
          <span className="text-sm font-semibold text-slate-700">Under the plan</span>
          <span className="text-xs font-semibold text-blue-900">~40% lower</span>
        </div>
        <div className="mt-2 flex h-9 w-full gap-1.5">
          <div
            className="animate-grow-x flex w-[24%] items-center justify-center rounded-lg bg-[#256abf] px-1 text-center text-[10px] font-bold leading-tight text-white"
            style={{ animationDelay: "0.45s" }}
          >
            $0 everyday care
          </div>
          <div
            className="animate-grow-x flex w-[52%] items-center justify-center rounded-lg bg-[#a34543] text-[11px] font-bold text-white"
            style={{ animationDelay: "0.6s" }}
          >
            Insurance for the big stuff
          </div>
          <div className="flex w-[24%] items-center justify-center rounded-lg border border-dashed border-blue-300 bg-blue-50 text-[10px] font-bold text-blue-900">
            saved
          </div>
        </div>
        <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-red-300 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-900">
          <HeartPulse className="h-3.5 w-3.5" />
          Plus honest, posted prices you can compare
        </div>
      </div>

      <p className="mt-5 text-xs leading-relaxed text-slate-500">
        Everyday care moves to a private family doctor you choose — no copay, no
        claim forms — so insurance goes back to covering the rare, expensive
        events it was built for. Premiums fall about 40%, and every specialist
        price is posted up front and legally binding.
      </p>
    </div>
  );
}
