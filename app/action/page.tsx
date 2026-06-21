import type { Metadata } from "next";
import { LetterGenerator } from "@/components/action/letter-generator";
import { OtvForm } from "@/components/action/otv-form";
import { ImpactExplorer } from "@/components/action/impact-explorer";
import { Petition } from "@/components/action/petition";

export const metadata: Metadata = {
  title: "Take Action",
  description:
    "Get involved: write to your representative, join an OTV working group, and sign the Shareholder Petition.",
};

export default function ActionPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-stone-500">
          Roll Up Your Sleeves
        </span>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-stone-900 sm:text-5xl">
          Take <span className="text-green-800">Action</span>
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-stone-600">
          Big changes start small: a signature, a letter, a neighbor who shows
          up. Every name and every envelope moves the plan from paper to law.
        </p>
      </div>

      <div className="mt-12 space-y-10">
        <Petition />

        <div className="grid gap-10">
          <LetterGenerator />
          <OtvForm />
        </div>

        <div className="border-t border-stone-200 pt-12">
          <ImpactExplorer />
        </div>
      </div>
    </div>
  );
}
