import Link from "next/link";
import { ArrowRight, ArrowDown, Handshake, HeartPulse, Receipt, Users } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Soft red-white-and-blue wash */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-blue-100/60 via-transparent to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-r from-red-100/30 via-transparent to-blue-100/40" />

      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 sm:pt-24 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-300 bg-blue-50 px-4 py-1.5 text-xs font-semibold text-blue-950">
              <Handshake className="h-3.5 w-3.5 text-red-700" />
              Rebuilding trust in America — every number public
            </span>

            <h1 className="mt-7 text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-[3.4rem]">
              Let&rsquo;s rebuild{" "}
              <span className="text-blue-900">trust in America</span>.
            </h1>

            <p className="mt-6 max-w-xl text-xl font-medium leading-snug text-slate-700">
              Government that does its job — fairly, efficiently, and out in the
              open. We&rsquo;re starting with the two reforms that reach every
              kitchen table.
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600">
              First, a tax system rebuilt on a{" "}
              <span className="font-semibold text-slate-900">
                sustainable, equitable footing
              </span>{" "}
              — nothing owed on your paycheck, and nothing owed by a small
              business until it grows into a giant. Second, healthcare that
              genuinely{" "}
              <span className="font-semibold text-slate-900">
                takes care of people
              </span>{" "}
              while driving down costs and cutting bureaucratic waste, with
              honest, posted prices. This is where we begin — not where we end.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/policy"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-800 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-blue-950/10 transition-colors hover:bg-blue-900"
              >
                See how it works — 2 minutes
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/action"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 shadow-sm transition-colors hover:border-slate-400 hover:bg-slate-50"
              >
                <Users className="h-4 w-4 text-red-700" />
                Would it help my family?
              </Link>
            </div>
          </div>

          {/* The two overhauls we're starting with — each jumps to its section */}
          <div className="space-y-4">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
              Where we&rsquo;re starting
            </p>

            <Link
              href="#taxes"
              className="group flex items-start gap-4 rounded-2xl border border-blue-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
            >
              <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-blue-100 text-blue-800">
                <Receipt className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-blue-900">
                  Overhaul 1 · Taxation
                </p>
                <h2 className="mt-1 text-lg font-bold text-slate-900">
                  A sustainable, equitable footing
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">
                  No tax on your paycheck or a small business — the country funds
                  itself by sharing in big-business growth.
                </p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-900 transition-all group-hover:gap-2.5">
                  See the tax plan <ArrowDown className="h-4 w-4" />
                </span>
              </div>
            </Link>

            <Link
              href="#healthcare"
              className="group flex items-start gap-4 rounded-2xl border border-red-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-red-300 hover:shadow-md"
            >
              <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-red-100 text-red-700">
                <HeartPulse className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-red-800">
                  Overhaul 2 · Healthcare
                </p>
                <h2 className="mt-1 text-lg font-bold text-slate-900">
                  Real care, lower costs, less waste
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">
                  A family doctor you choose, honest posted prices, and insurance
                  that finally does its real job.
                </p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-red-800 transition-all group-hover:gap-2.5">
                  See the health plan <ArrowDown className="h-4 w-4" />
                </span>
              </div>
            </Link>

            <p className="px-1 text-sm text-slate-500">
              The first two overhauls of many — this is how we rebuild trust,
              step by step.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
