"use client";

import { useMemo, useState } from "react";
import { Check, Copy, Mail, PenLine } from "lucide-react";

const TOPICS = [
  { id: "wage-clawback", label: "The Wage Clawback Clause" },
  { id: "unjust-enrichment", label: "The Unjust Enrichment Tax" },
  { id: "both", label: "Both (Full CPP Package)" },
] as const;

type TopicId = (typeof TOPICS)[number]["id"];

function buildLetter(name: string, state: string, topic: TopicId): string {
  const rep = state ? `Representative for the State of ${state}` : "Representative";
  const intro = `Dear ${rep},

My name is ${name || "[Your Name]"}, and I am writing as your constituent to ask for decisive action on the Compensation Preservation Protocol (CPP) — the legislative core of the American Healthcare Trust transition.

When private health premiums are abolished on Day 1 of the AHT, American employers will be released from approximately $1.5 Trillion in annual premium obligations. That money is not theirs to keep. It is deferred wages, earned by working people and paid invisibly to insurance carriers for decades.`;

  const clawback = `

I urge you to pass the WAGE CLAWBACK CLAUSE: amend the Fair Labor Standards Act so that every worker's certified Total Compensation baseline — base salary plus employer health contribution — becomes their new minimum cash salary on the AHT launch date. A worker earning $50,000 with a $15,000 employer premium must see a clean $65,000 baseline cash wage, automatically, with the employer's total outflow remaining net-neutral.`;

  const enrichment = `

I further urge you to enact the 100% UNJUST ENRICHMENT TAX, with its 20% punitive surcharge, on any corporation that attempts to retain health insurance savings rather than passing them to labor. The economic logic must be unambiguous: it must be mathematically more expensive to steal the savings than to pay the employee.`;

  const close = `

This is not a partisan request. It is the difference between a $1.5 Trillion wage increase for American workers and a $1.5 Trillion windfall for corporate balance sheets. History will record which side of that ledger you stood on.

Respectfully,
${name || "[Your Name]"}
${state ? `${state} Constituent` : "Constituent"}`;

  if (topic === "wage-clawback") return intro + clawback + close;
  if (topic === "unjust-enrichment") return intro + enrichment + close;
  return intro + clawback + enrichment + close;
}

const US_STATES = [
  "Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado",
  "Connecticut", "Delaware", "Florida", "Georgia", "Hawaii", "Idaho",
  "Illinois", "Indiana", "Iowa", "Kansas", "Kentucky", "Louisiana", "Maine",
  "Maryland", "Massachusetts", "Michigan", "Minnesota", "Mississippi",
  "Missouri", "Montana", "Nebraska", "Nevada", "New Hampshire", "New Jersey",
  "New Mexico", "New York", "North Carolina", "North Dakota", "Ohio",
  "Oklahoma", "Oregon", "Pennsylvania", "Rhode Island", "South Carolina",
  "South Dakota", "Tennessee", "Texas", "Utah", "Vermont", "Virginia",
  "Washington", "West Virginia", "Wisconsin", "Wyoming",
];

export function LetterGenerator() {
  const [name, setName] = useState("");
  const [state, setState] = useState("");
  const [topic, setTopic] = useState<TopicId>("both");
  const [copied, setCopied] = useState(false);

  const letter = useMemo(() => buildLetter(name, state, topic), [name, state, topic]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(letter);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable — user can select manually
    }
  };

  return (
    <div id="letter" className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100">
          <PenLine className="h-5 w-5 text-blue-800" />
        </span>
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            Write to Your Representative
          </h2>
          <p className="text-xs text-slate-500">
            Ask for the Wage Clawback Clause and the Unjust Enrichment Tax —
            we&rsquo;ll draft the letter for you
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-5">
        <div className="space-y-5 lg:col-span-2">
          <div>
            <label htmlFor="lg-name" className="text-sm font-semibold text-slate-700">
              Your name
            </label>
            <input
              id="lg-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Jane Q. Citizen"
              className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="lg-state" className="text-sm font-semibold text-slate-700">
              Your state
            </label>
            <select
              id="lg-state"
              value={state}
              onChange={(e) => setState(e.target.value)}
              className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
            >
              <option value="">Select a state…</option>
              {US_STATES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
          <div>
            <span className="text-sm font-semibold text-slate-700">Your ask</span>
            <div className="mt-2 space-y-2">
              {TOPICS.map((t) => (
                <label
                  key={t.id}
                  className="flex cursor-pointer items-center gap-3 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-700 has-[:checked]:border-blue-600 has-[:checked]:bg-blue-50"
                >
                  <input
                    type="radio"
                    name="lg-topic"
                    checked={topic === t.id}
                    onChange={() => setTopic(t.id)}
                    className="accent-blue-800"
                  />
                  {t.label}
                </label>
              ))}
            </div>
          </div>
          <button
            type="button"
            onClick={copy}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-800 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-900"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" /> Copied to clipboard
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" /> Copy letter
              </>
            )}
          </button>
          <p className="flex items-start gap-2 text-xs text-slate-500">
            <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            Drafted entirely in your browser — copy it, then paste into your
            representative&rsquo;s contact form or constituent mail portal.
          </p>
        </div>

        <div className="lg:col-span-3">
          <textarea
            readOnly
            value={letter}
            aria-label="Generated letter"
            className="h-[480px] w-full resize-none rounded-xl border border-slate-200 bg-paper p-5 font-serif text-sm leading-relaxed text-slate-800 focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
}
