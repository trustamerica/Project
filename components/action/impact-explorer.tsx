"use client";

import { useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { cn } from "@/lib/utils";
import { PERSONAS } from "@/lib/policy-data";
import { PolicyIcon } from "@/components/icon";

const ACCENTS = {
  emerald: {
    text: "text-green-800",
    icon: "text-green-700",
    border: "border-green-300",
    bg: "bg-green-100",
    dot: "bg-green-600",
    activeTab: "border-green-400 bg-green-50 text-green-900",
  },
  cyan: {
    text: "text-sky-800",
    icon: "text-sky-700",
    border: "border-sky-300",
    bg: "bg-sky-100",
    dot: "bg-sky-600",
    activeTab: "border-sky-400 bg-sky-50 text-sky-900",
  },
  amber: {
    text: "text-amber-800",
    icon: "text-amber-700",
    border: "border-amber-300",
    bg: "bg-amber-100",
    dot: "bg-amber-500",
    activeTab: "border-amber-400 bg-amber-50 text-amber-900",
  },
} as const;

export function ImpactExplorer() {
  const [index, setIndex] = useState(0);
  const persona = PERSONAS[index];
  const accent = ACCENTS[persona.accent];

  const step = (delta: number) =>
    setIndex((i) => (i + delta + PERSONAS.length) % PERSONAS.length);

  return (
    <div id="impact-explorer" className="scroll-mt-24">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
            How It Affects <span className="text-green-800">You</span>
          </h2>
          <p className="mt-2 text-sm text-stone-600">
            Meet three of your neighbors and see what the plan means for each
            of them.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous persona"
            className="rounded-lg border border-stone-300 bg-white p-2.5 text-stone-500 transition-colors hover:border-stone-400 hover:text-stone-900"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next persona"
            className="rounded-lg border border-stone-300 bg-white p-2.5 text-stone-500 transition-colors hover:border-stone-400 hover:text-stone-900"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Persona tabs */}
      <div className="mt-6 grid gap-2 sm:grid-cols-3">
        {PERSONAS.map((p, i) => {
          const a = ACCENTS[p.accent];
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => setIndex(i)}
              className={cn(
                "flex items-center gap-3 rounded-xl border px-4 py-3.5 text-left transition-colors",
                i === index
                  ? a.activeTab
                  : "border-stone-200 bg-white text-stone-600 hover:border-stone-300 hover:text-stone-900"
              )}
            >
              <span
                className={cn(
                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg",
                  i === index ? a.bg : "bg-stone-100"
                )}
              >
                <PolicyIcon
                  name={p.icon}
                  className={cn("h-4.5 w-4.5", i === index ? a.icon : "text-stone-500")}
                />
              </span>
              <span>
                <span className="block text-sm font-bold">{p.name}</span>
                <span className="block text-xs opacity-70">{p.role}</span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Active persona detail */}
      <div className={cn("mt-6 rounded-2xl border bg-white p-6 shadow-sm sm:p-8", accent.border)}>
        <span className={cn("text-xs font-bold uppercase tracking-[0.2em]", accent.text)}>
          {persona.protocol}
        </span>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {/* Status quo */}
          <div className="rounded-xl border border-stone-200 bg-stone-50 p-6">
            <h3 className="font-sans text-sm font-bold uppercase tracking-wider text-stone-500">
              {persona.statusQuo.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-stone-600">
              {persona.statusQuo.body}
            </p>
            <dl className="mt-5 grid grid-cols-3 gap-3">
              {persona.statusQuo.stats.map((s) => (
                <div key={s.label} className="rounded-lg bg-white p-3 shadow-sm">
                  <dt className="text-[10px] uppercase tracking-wider text-stone-400">
                    {s.label}
                  </dt>
                  <dd className="mt-1 text-sm font-bold text-stone-700">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* The shift */}
          <div className={cn("relative rounded-xl border bg-white p-6", accent.border)}>
            <span
              className={cn(
                "absolute -left-3 top-1/2 hidden h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full lg:flex",
                accent.bg
              )}
            >
              <ArrowRight className={cn("h-3.5 w-3.5", accent.icon)} />
            </span>
            <h3 className={cn("font-sans text-sm font-bold uppercase tracking-wider", accent.text)}>
              {persona.shift.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-stone-700">
              {persona.shift.body}
            </p>
            <dl className="mt-5 grid grid-cols-3 gap-3">
              {persona.shift.stats.map((s) => (
                <div key={s.label} className={cn("rounded-lg p-3", accent.bg)}>
                  <dt className="text-[10px] uppercase tracking-wider text-stone-600">
                    {s.label}
                  </dt>
                  <dd className={cn("mt-1 text-sm font-bold", accent.text)}>
                    {s.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <p className="mt-6 flex items-start gap-3 border-t border-stone-200 pt-5 font-serif text-sm font-medium italic text-stone-700">
          <Quote className={cn("h-4 w-4 shrink-0", accent.icon)} />
          {persona.punchline}
        </p>
      </div>

      {/* Slider dots */}
      <div className="mt-5 flex justify-center gap-2">
        {PERSONAS.map((p, i) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Show ${p.name}`}
            className={cn(
              "h-2 rounded-full transition-all",
              i === index ? cn("w-8", ACCENTS[p.accent].dot) : "w-2 bg-stone-300"
            )}
          />
        ))}
      </div>
    </div>
  );
}
