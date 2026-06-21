import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Sprout } from "lucide-react";
import { RoadmapTimeline } from "@/components/roadmap/timeline";

export const metadata: Metadata = {
  title: "Implementation Roadmap",
  description:
    "The Strangler Fig transition strategy: a 3-phase, 10-year migration from the legacy tax and healthcare systems to the AST/AHT operating system.",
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
          Nothing changes overnight. The new system is built carefully around
          the old one over ten years — three phases, clearly marked, with no
          sudden shocks to anyone&rsquo;s paycheck, savings, or doctor.
        </p>
      </div>

      <div className="mt-14">
        <RoadmapTimeline />
      </div>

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
