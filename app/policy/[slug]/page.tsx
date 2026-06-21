import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MessageCircleHeart,
  Sparkles,
} from "lucide-react";
import { PROPOSALS } from "@/lib/policy-data";
import { cn } from "@/lib/utils";
import { PolicyIcon } from "@/components/icon";
import { PillarBadge, StatusBadge } from "@/components/ui/badge";
import { Disclosure } from "@/components/ui/disclosure";
import { CppCalculator } from "@/components/policy/cpp-calculator";

export function generateStaticParams() {
  return PROPOSALS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const proposal = PROPOSALS.find((p) => p.slug === slug);
  if (!proposal) return {};
  return { title: proposal.title, description: proposal.plain.headline };
}

export default async function ProposalPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const proposal = PROPOSALS.find((p) => p.slug === slug);
  if (!proposal) notFound();

  const isAst = proposal.pillar === "AST";
  const accentText = isAst ? "text-green-800" : "text-sky-800";
  const accentIcon = isAst ? "text-green-700" : "text-sky-700";
  const related = PROPOSALS.filter(
    (p) => p.pillar === proposal.pillar && p.slug !== proposal.slug
  ).slice(0, 3);

  return (
    <article className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <Link
        href="/policy"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-stone-500 hover:text-stone-900"
      >
        <ArrowLeft className="h-4 w-4" /> Back to the Plan
      </Link>

      {/* Header */}
      <header className="mt-8">
        <div className="flex flex-wrap items-center gap-2">
          <PillarBadge pillar={proposal.pillar} />
          <StatusBadge status={proposal.status} />
        </div>
        <div className="mt-6 flex items-start gap-4">
          <span
            className={cn(
              "flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl",
              isAst ? "bg-green-100" : "bg-sky-100"
            )}
          >
            <PolicyIcon name={proposal.icon} className={cn("h-7 w-7", accentIcon)} />
          </span>
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
              {proposal.title}
            </h1>
            <p className={cn("mt-2 text-base font-semibold", accentText)}>
              {proposal.tagline}
            </p>
          </div>
        </div>
      </header>

      {/* The plain-English layer — what this means for you */}
      <section className="mt-10 rounded-2xl border border-amber-200 bg-amber-50/70 p-7 sm:p-8">
        <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-amber-800">
          <MessageCircleHeart className="h-4 w-4" /> In Plain English
        </span>
        <h2 className="mt-3 text-xl font-bold leading-snug text-stone-900 sm:text-2xl">
          {proposal.plain.headline}
        </h2>
        <p className="mt-4 leading-relaxed text-stone-700">{proposal.plain.body}</p>
      </section>

      {/* Problem vs Clean Slate — the story */}
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-rose-200 bg-rose-50/70 p-7">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-rose-800">
            <AlertTriangle className="h-4 w-4" /> The Problem Today
          </span>
          <h2 className="mt-4 text-lg font-bold text-stone-900">
            {proposal.problem.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-stone-600">
            {proposal.problem.body}
          </p>
        </section>

        <section
          className={cn(
            "rounded-2xl border p-7",
            isAst ? "border-green-200 bg-green-50/70" : "border-sky-200 bg-sky-50/70"
          )}
        >
          <span
            className={cn(
              "inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em]",
              accentText
            )}
          >
            <Sparkles className="h-4 w-4" /> The Fix
          </span>
          <h2 className="mt-4 text-lg font-bold text-stone-900">
            {proposal.cleanSlate.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-stone-600">
            {proposal.cleanSlate.body}
          </p>
        </section>
      </div>

      {/* Everything deeper lives behind expanders */}
      <section className="mt-12">
        <h2 className="text-sm font-bold uppercase tracking-wider text-stone-500">
          Want to dig deeper?
        </h2>
        <div className="mt-4 space-y-3">
          <Disclosure title="The key numbers, at a glance">
            <p className="mb-4">{proposal.summary}</p>
            <div className="grid gap-3 sm:grid-cols-2">
              {proposal.keyFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="rounded-lg border border-stone-200 bg-stone-50/60 p-4"
                >
                  <p className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
                    {fact.label}
                  </p>
                  <p className={cn("mt-1.5 font-serif text-lg font-bold tracking-tight", accentText)}>
                    {fact.value}
                  </p>
                  {fact.detail && (
                    <p className="mt-1 text-xs leading-relaxed text-stone-500">
                      {fact.detail}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </Disclosure>

          <Disclosure title="What exactly is broken today?">
            <ul className="space-y-3">
              {proposal.problem.points.map((point) => (
                <li key={point} className="flex gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500" />
                  {point}
                </li>
              ))}
            </ul>
          </Disclosure>

          <Disclosure title="How the fix works, point by point">
            <ul className="space-y-3">
              {proposal.cleanSlate.points.map((point) => (
                <li key={point} className="flex gap-3">
                  <CheckCircle2 className={cn("mt-0.5 h-4 w-4 shrink-0", accentIcon)} />
                  {point}
                </li>
              ))}
            </ul>
          </Disclosure>

          {proposal.sections.map((section) => (
            <Disclosure key={section.heading} title={section.heading}>
              <p>{section.body}</p>
              {section.bullets && (
                <ul className="mt-4 space-y-3">
                  {section.bullets.map((b) => (
                    <li key={b.title}>
                      <span className="font-bold text-stone-900">{b.title}:</span>{" "}
                      {b.text}
                    </li>
                  ))}
                </ul>
              )}
            </Disclosure>
          ))}
        </div>
      </section>

      {/* Interactive calculator */}
      <div className="mt-14">
        <CppCalculator />
      </div>

      {/* Related blueprints — compact rows, not tiles */}
      {related.length > 0 && (
        <section className="mt-14 border-t border-stone-200 pt-10">
          <h2 className="text-lg font-bold text-stone-900">
            More from the {isAst ? "Shareholder" : "Healthcare"} Trust
          </h2>
          <ul className="mt-5 divide-y divide-stone-100 overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
            {related.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/policy/${p.slug}`}
                  className={cn(
                    "group flex items-center gap-4 px-5 py-4 transition-colors",
                    isAst ? "hover:bg-green-50/60" : "hover:bg-sky-50/60"
                  )}
                >
                  <PolicyIcon name={p.icon} className={cn("h-5 w-5 shrink-0", accentIcon)} />
                  <div className="min-w-0 flex-1">
                    <span className="font-bold text-stone-900">{p.title}</span>
                    <p className="mt-0.5 line-clamp-1 text-xs text-stone-500">
                      {p.plain.headline}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-stone-300 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
