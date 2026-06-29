import Link from "next/link";
import {
  ArrowRight,
  HandCoins,
  ShoppingCart,
  TrendingUp,
} from "lucide-react";
import { Hero } from "@/components/home/hero";
import { ImpactTracker } from "@/components/home/impact-tracker";
import { BudgetChart } from "@/components/visuals/budget-chart";
import { FiscalSustainability } from "@/components/visuals/fiscal-sustainability";
import { GrowthShareVisual } from "@/components/visuals/growth-share-visual";
import { TwoDoorsVisual } from "@/components/visuals/two-doors-visual";
import { Disclosure } from "@/components/ui/disclosure";
import { PolicyIcon } from "@/components/icon";
import { CORE_PARAMS, PERSONAS, ROADMAP } from "@/lib/policy-data";
import { cn } from "@/lib/utils";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ThreeSteps />
      <TwoTrusts />
      <ImpactTracker />
      <BudgetSection />
      <FiscalSustainability />
      <PeopleStories />
      <RoadmapTeaser />
    </>
  );
}

function ThreeSteps() {
  const steps = [
    {
      icon: TrendingUp,
      accent: "bg-green-100 text-green-700",
      title: "Big companies share their growth",
      body: "When a company worth more than $50 million grows, the country takes a 40% share of just the new growth — paid in stock, not cash. Small businesses and everything you own: untouched.",
    },
    {
      icon: ShoppingCart,
      accent: "bg-sky-100 text-sky-700",
      title: "One simple tax, built into the price tag",
      body: "A sales tax already included in sticker prices replaces the income tax, the payroll tax, and tax filing entirely. The price you see on the shelf is the price you pay.",
    },
    {
      icon: HandCoins,
      accent: "bg-amber-100 text-amber-700",
      title: "The necessities of life stay untaxed",
      body: "A monthly rebate returns the sales tax on essentials before you spend a dime — your own money back, not a handout. Everyday care comes from a private doctor you choose, and every dollar in and out is published.",
    },
  ];

  return (
    <section className="border-y border-stone-200 bg-sand">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-stone-500">
            The 60-Second Version
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
            The Whole Idea, in Three Steps
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((step, i) => (
            <div
              key={step.title}
              className="relative rounded-2xl border border-stone-200 bg-white p-7 shadow-sm"
            >
              <span className="absolute -top-4 left-7 flex h-8 w-8 items-center justify-center rounded-full bg-stone-900 font-serif text-sm font-bold text-white">
                {i + 1}
              </span>
              <span className={cn("mt-2 flex h-11 w-11 items-center justify-center rounded-xl", step.accent)}>
                <step.icon className="h-5.5 w-5.5" />
              </span>
              <h3 className="mt-4 text-lg font-bold text-stone-900">{step.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-stone-600">{step.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/policy"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-green-800 hover:text-green-900"
          >
            Got 2 more minutes? Get the full picture <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function TwoTrusts() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
          Two Trusts. One Promise.
        </h2>
        <p className="mt-4 text-stone-600">
          One handles the money, one handles your health — and each one makes
          the other stronger.
        </p>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <div className="flex flex-col rounded-2xl border border-green-200 bg-white p-8 shadow-sm">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-green-800">
            The money side
          </span>
          <h3 className="mt-3 text-xl font-bold text-stone-900">
            The American Shareholder Trust
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-stone-600">
            Instead of taxing your work or your savings, the country becomes a
            quiet, non-voting partner in big-business growth. What you already
            own is never touched — Washington shares only in the{" "}
            <span className="font-semibold text-stone-900">new</span> growth,
            which is how it funds itself without reaching into your paycheck.
          </p>
          <GrowthShareVisual className="mt-6" />
          <Link
            href="/policy#money"
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-green-800 transition-all hover:gap-2.5"
          >
            Your money questions, answered <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="flex flex-col rounded-2xl border border-sky-200 bg-white p-8 shadow-sm">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-sky-800">
            The health side
          </span>
          <h3 className="mt-3 text-xl font-bold text-stone-900">
            The American Healthcare Trust
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-stone-600">
            Health care splits into two simple doors: everyday care with a
            private family doctor you choose, and major care in a competitive
            market with{" "}
            <span className="font-semibold text-stone-900">honest, posted prices</span>{" "}
            you can compare like airline tickets. Private insurance still runs
            the show — it just gets far cheaper.
          </p>
          <TwoDoorsVisual className="mt-6" />
          <Link
            href="/policy#health"
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-800 transition-all hover:gap-2.5"
          >
            Your health questions, answered <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function BudgetSection() {
  return (
    <section className="border-y border-stone-200 bg-sand">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-stone-500">
              The Math, In Public
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-stone-900">
              Does It Actually Add Up? Here&rsquo;s the Receipt.
            </h2>
            <p className="mt-4 leading-relaxed text-stone-600">
              Like any household, the country has to make the numbers work. The
              two trusts bring in $5.8 trillion a year — enough to keep every
              promise the government already makes, fund the new private-market
              health system and the rebate, and still finish the year with money
              left over.
            </p>
            <Disclosure title="See the exact line items" className="mt-6">
              <table className="w-full text-sm">
                <tbody>
                  {CORE_PARAMS.reconciliation.map((row) => (
                    <tr key={row.category} className="border-b border-stone-100 last:border-0">
                      <td className="py-2.5 pr-3 font-semibold text-stone-800">{row.category}</td>
                      <td className="py-2.5 pr-3 text-xs text-stone-500">{row.metric}</td>
                      <td
                        className={cn(
                          "py-2.5 text-right tabular-nums",
                          row.amount >= 0 ? "font-semibold text-green-700" : "text-stone-600"
                        )}
                      >
                        {row.amount >= 0 ? "+" : "−"}${Math.abs(row.amount).toLocaleString()}B
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-3 text-xs text-stone-500">
                Annual federal budget reconciliation, projected Year 3. AST/AHT
                Financial Impact Assessment.
              </p>
            </Disclosure>
          </div>
          <BudgetChart />
        </div>
      </div>
    </section>
  );
}

function PeopleStories() {
  const accents: Record<string, string> = {
    emerald: "border-green-200 bg-green-50/60",
    cyan: "border-sky-200 bg-sky-50/60",
    amber: "border-amber-200 bg-amber-50/60",
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
          What It Means for Someone Like You
        </h2>
        <p className="mt-4 text-stone-600">
          A warehouse worker, a small-business founder, and a retired
          schoolteacher — three honest looks at the before and after.
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {PERSONAS.map((p) => (
          <Link
            key={p.id}
            href="/action"
            className={cn(
              "group flex flex-col rounded-2xl border p-7 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md",
              accents[p.accent]
            )}
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white shadow-sm">
              <PolicyIcon name={p.icon} className="h-5 w-5 text-stone-700" />
            </span>
            <h3 className="mt-4 text-lg font-bold text-stone-900">{p.name}</h3>
            <p className="text-xs font-semibold text-stone-500">{p.role}</p>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-stone-700">
              &ldquo;{p.punchline}&rdquo;
            </p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-stone-700 transition-all group-hover:gap-2.5 group-hover:text-stone-900">
              See the full story <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

function RoadmapTeaser() {
  const accents: Record<string, string> = {
    emerald: "text-green-800",
    cyan: "text-sky-800",
    violet: "text-amber-700",
  };

  return (
    <section className="border-t border-stone-200">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-stone-500">
              One Careful Step at a Time
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-stone-900">
              A 10-Year Transition. No Sudden Shocks.
            </h2>
          </div>
          <Link
            href="/roadmap"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-green-800 hover:text-green-900"
          >
            Full roadmap <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {ROADMAP.map((phase) => (
            <Link
              key={phase.phase}
              href="/roadmap"
              className="group rounded-2xl border border-stone-200 bg-white p-6 shadow-sm transition-colors hover:border-stone-300"
            >
              <span
                className={cn(
                  "text-xs font-bold uppercase tracking-[0.2em]",
                  accents[phase.accent]
                )}
              >
                Phase {phase.phase} · {phase.years}
              </span>
              <h3 className="mt-3 text-lg font-bold text-stone-900">{phase.name}</h3>
              <p className="mt-2 text-sm text-stone-600">{phase.goal}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
