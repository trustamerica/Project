import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, HeartPulse, Landmark } from "lucide-react";
import { Disclosure } from "@/components/ui/disclosure";
import { GrowthShareVisual } from "@/components/visuals/growth-share-visual";
import { TwoDoorsVisual } from "@/components/visuals/two-doors-visual";
import { StatusBadge } from "@/components/ui/badge";
import { PLAN_FAQS, PROPOSALS, type Pillar, type PlanFaq } from "@/lib/policy-data";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "The Plan, in Plain English",
  description:
    "The Trust America plan explained the way you'd explain it to a neighbor — with the full technical blueprints one click deeper for anyone who wants them.",
};

export default function PolicyPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mx-auto max-w-3xl text-center">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-stone-500">
          The Plan
        </span>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-stone-900 sm:text-5xl">
          Here&rsquo;s the Deal, <span className="text-green-800">in Plain English</span>
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-stone-600">
          Two big ideas: stop taxing work, and let competition — not
          bureaucracy — make health care affordable. Start with the questions
          below, and dig as deep as you like. The full technical blueprints are
          always one click away.
        </p>

        {/* Jump chips */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {[
            { href: "#money", label: "Money & taxes", icon: Landmark, style: "border-green-300 bg-green-50 text-green-900 hover:border-green-400" },
            { href: "#health", label: "Health care", icon: HeartPulse, style: "border-sky-300 bg-sky-50 text-sky-900 hover:border-sky-400" },
            { href: "#library", label: "The full blueprints", icon: BookOpen, style: "border-stone-300 bg-white text-stone-700 hover:border-stone-400" },
          ].map((chip) => (
            <a
              key={chip.href}
              href={chip.href}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors",
                chip.style
              )}
            >
              <chip.icon className="h-4 w-4" />
              {chip.label}
            </a>
          ))}
        </div>
      </div>

      <PlanSection
        id="money"
        pillar="AST"
        kicker="Part 1 — Money & Taxes"
        title="The American Shareholder Trust"
        intro="Instead of taxing your work, your home, or your savings, the country becomes a quiet, non-voting partner in big-business growth — and that's how it funds itself. Your paycheck is yours to keep, every small business pays nothing until it grows into a giant, and a monthly rebate keeps the necessities of life tax-free."
        visual={<GrowthShareVisual />}
        visualCaption="The country only ever shares in new growth — what you already own stays yours."
      />

      <PlanSection
        id="health"
        pillar="AHT"
        kicker="Part 2 — Health Care"
        title="The American Healthcare Trust"
        intro="Health care splits into two doors. Door one: everyday care with a private family doctor you choose, with no copay and no paperwork. Door two: the big stuff — surgery, specialists — in a competitive private market where every price is posted publicly and legally binding, and your insurance runs the show for far less."
        visual={<TwoDoorsVisual />}
        visualCaption="Routine care gets simple; major care gets honest price tags and real competition."
      />

      <BlueprintLibrary />
    </div>
  );
}

function PlanSection({
  id,
  pillar,
  kicker,
  title,
  intro,
  visual,
  visualCaption,
}: {
  id: string;
  pillar: Pillar;
  kicker: string;
  title: string;
  intro: string;
  visual: React.ReactNode;
  visualCaption: string;
}) {
  const isAst = pillar === "AST";
  const faqs = PLAN_FAQS[pillar];

  return (
    <section id={id} className="mt-20 scroll-mt-24 border-t border-stone-200 pt-16">
      <div className="grid gap-12 lg:grid-cols-2">
        {/* Story + visual */}
        <div>
          <span
            className={cn(
              "text-xs font-bold uppercase tracking-[0.2em]",
              isAst ? "text-green-800" : "text-sky-800"
            )}
          >
            {kicker}
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-stone-900">
            {title}
          </h2>
          <p className="mt-4 leading-relaxed text-stone-600">{intro}</p>
          <div
            className={cn(
              "mt-8 rounded-2xl border bg-white p-6 shadow-sm",
              isAst ? "border-green-200" : "border-sky-200"
            )}
          >
            {visual}
            <p className="mt-4 border-t border-stone-100 pt-3 text-center text-xs text-stone-500">
              {visualCaption}
            </p>
          </div>
        </div>

        {/* The questions everyone asks */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-stone-500">
            The questions everyone asks
          </h3>
          <div className="mt-4 space-y-3">
            {faqs.map((faq) => (
              <FaqItem key={faq.q} faq={faq} pillar={pillar} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FaqItem({ faq, pillar }: { faq: PlanFaq; pillar: Pillar }) {
  const isAst = pillar === "AST";
  return (
    <Disclosure title={faq.q}>
      <p>{faq.a}</p>
      {faq.more && (
        <p className="mt-3 rounded-lg bg-stone-50 p-3.5 text-[13px] leading-relaxed text-stone-600">
          {faq.more}
        </p>
      )}
      {faq.link && (
        <Link
          href={faq.link.href}
          className={cn(
            "mt-3.5 inline-flex items-center gap-1.5 text-sm font-semibold",
            isAst
              ? "text-green-800 hover:text-green-900"
              : "text-sky-800 hover:text-sky-900"
          )}
        >
          {faq.link.label} <ArrowRight className="h-4 w-4" />
        </Link>
      )}
    </Disclosure>
  );
}

function BlueprintLibrary() {
  const groups: { pillar: Pillar; name: string; blurb: string }[] = [
    {
      pillar: "AST",
      name: "Shareholder Trust blueprints",
      blurb: "The money side, in full technical detail.",
    },
    {
      pillar: "AHT",
      name: "Healthcare Trust blueprints",
      blurb: "The health side, in full technical detail.",
    },
  ];

  return (
    <section id="library" className="mt-20 scroll-mt-24 border-t border-stone-200 pt-16">
      <div className="max-w-2xl">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-stone-500">
          For the Detail-Lovers
        </span>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-stone-900">
          The Full Blueprints
        </h2>
        <p className="mt-4 text-stone-600">
          Every proposal, written down where anyone can read it — thresholds,
          formulas, edge cases and all. No surprises, nothing hidden.
        </p>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-2">
        {groups.map((group) => {
          const isAst = group.pillar === "AST";
          const items = PROPOSALS.filter((p) => p.pillar === group.pillar);
          return (
            <div key={group.pillar}>
              <h3
                className={cn(
                  "text-sm font-bold uppercase tracking-wider",
                  isAst ? "text-green-800" : "text-sky-800"
                )}
              >
                {group.name}
              </h3>
              <p className="mt-1 text-xs text-stone-500">{group.blurb}</p>
              <ul className="mt-4 divide-y divide-stone-100 overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
                {items.map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/policy/${p.slug}`}
                      className={cn(
                        "group flex items-center gap-4 px-5 py-4 transition-colors",
                        isAst ? "hover:bg-green-50/60" : "hover:bg-sky-50/60"
                      )}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-bold text-stone-900">{p.title}</span>
                          <StatusBadge status={p.status} />
                        </div>
                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-stone-500">
                          {p.plain.headline}
                        </p>
                      </div>
                      <ArrowRight
                        className={cn(
                          "h-4 w-4 shrink-0 text-stone-300 transition-all group-hover:translate-x-0.5",
                          isAst ? "group-hover:text-green-700" : "group-hover:text-sky-700"
                        )}
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
