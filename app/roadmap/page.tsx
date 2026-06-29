import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, HeartPulse, Landmark, Sprout } from "lucide-react";
import { RoadmapTimeline } from "@/components/roadmap/timeline";
import { AST_ROADMAP } from "@/lib/policy-data";

export const metadata: Metadata = {
  title: "Implementation Roadmap",
  description:
    "The Strangler Fig transition strategy: two 3-phase, 10-year rollouts — one for the tax & spending plan (AST), one for health care (AHT) — migrating off the legacy systems with no sudden shocks.",
};

export default function RoadmapPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-stone-500">
          <Sprout className="h-4 w-4 text-green-700" />
          One Careful Step at a Time
        </span>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-stone-900 sm:text-5xl">
          Implementation <span className="text-green-800">Roadmap</span>
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-stone-600">
          Nothing changes overnight. Both halves of the plan are built carefully
          around the old system over the same ten years — the money side and the
          health side, each in three clearly marked phases, with no sudden shocks
          to anyone&rsquo;s paycheck, savings, business, or doctor.
        </p>
      </div>

      {/* The money: AST rollout */}
      <section className="mt-16">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-green-800">
            <Landmark className="h-4 w-4" />
            The Money — The Shareholder Trust
          </span>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
            How the tax &amp; spending plan rolls out
          </h2>
          <p className="mt-3 leading-relaxed text-stone-600">
            The income tax isn&rsquo;t switched off with a flip. The new funding
            system is stood up first, the sales tax phases in only as the income
            tax phases out dollar-for-dollar, and the whole thing ends with the
            old code retired and the debt finally falling.
          </p>
        </div>
        <div className="mt-10">
          <RoadmapTimeline phases={AST_ROADMAP} />
        </div>
      </section>

      {/* Your health: AHT rollout */}
      <section className="mt-20 border-t border-stone-200 pt-16">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-sky-800">
            <HeartPulse className="h-4 w-4" />
            Your Health — The Healthcare Trust
          </span>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
            How the health care plan rolls out
          </h2>
          <p className="mt-3 leading-relaxed text-stone-600">
            The infrastructure and price transparency come first, a public
            option proves the model on a limited group, and only then does the
            full system come online — with the legacy claims machinery shut down
            last, never first.
          </p>
        </div>
        <div className="mt-10">
          <RoadmapTimeline />
        </div>
      </section>

      <div className="mt-16 rounded-2xl border border-stone-200 bg-white p-8 text-center shadow-sm">
        <h2 className="text-xl font-bold text-stone-900">
          The timeline only moves if we push it together.
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-stone-600">
          Phase 1 begins with legislation. Legislation begins with neighbors
          who ask for it.
        </p>
        <Link
          href="/action"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-green-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-green-800"
        >
          See how to help <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
