import Link from "next/link";
import { ArrowRight, CheckCircle2, HeartPulse, Receipt } from "lucide-react";
import { Hero } from "@/components/home/hero";
import { ImpactTracker } from "@/components/home/impact-tracker";
import { BudgetChart } from "@/components/visuals/budget-chart";
import { FiscalSustainability } from "@/components/visuals/fiscal-sustainability";
import { GrowthShareVisual } from "@/components/visuals/growth-share-visual";
import { PaycheckVisual } from "@/components/visuals/paycheck-visual";
import { PremiumVisual } from "@/components/visuals/premium-visual";
import { TwoDoorsVisual } from "@/components/visuals/two-doors-visual";
import { Disclosure } from "@/components/ui/disclosure";
import { PolicyIcon } from "@/components/icon";
import { CORE_PARAMS, PERSONAS, ROADMAP } from "@/lib/policy-data";
import { cn } from "@/lib/utils";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TaxSection />
      <HealthSection />
      <ImpactTracker />
      <BudgetSection />
      <FiscalSustainability />
      <PeopleStories />
      <RoadmapTeaser />
    </>
  );
}

function TaxSection() {
  const points = [
    {
      title: "No income tax, no payroll tax",
      body: "Your take-home pay becomes your whole salary. April 15th and the filing paperwork simply disappear for working Americans.",
    },
    {
      title: "One simple sales tax, built into the price tag",
      body: "A single sales tax — already included in sticker prices — replaces the income tax, the payroll tax, and filing entirely. The price you see is the price you pay.",
    },
    {
      title: "The necessities of life stay untaxed",
      body: "A monthly rebate returns the tax on food, shelter, and energy before you ever spend it. Your own money back — never a handout, never means-tested.",
    },
  ];

  const stats = [
    { value: "$0", label: "income & payroll tax on your paycheck" },
    { value: "0%", label: "tax until a business passes $50M a year" },
    { value: "$5.8T", label: "raised a year — every number public" },
  ];

  return (
    <section id="taxes" className="scroll-mt-20 border-y border-slate-200 bg-mist">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-900">
            <Receipt className="h-4 w-4" />
            Overhaul 1 · Taxation
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            A Tax System on a Sustainable, Equitable Footing
          </h2>
          <p className="mt-4 leading-relaxed text-slate-600">
            Today the government taxes your work, then taxes it again when you
            save. We start over. Nothing is owed on your paycheck, and nothing is
            owed by a small business until it grows into a giant — the country
            funds itself instead by sharing in the growth of big business, paid
            in stock rather than cash. Sustainable for the Treasury, equitable
            for you.
          </p>
        </div>

        {/* What it means for your paycheck */}
        <div className="mt-14 grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h3 className="text-xl font-bold text-slate-900">
              What changes for your paycheck
            </h3>
            <ul className="mt-6 space-y-5">
              {points.map((p) => (
                <li key={p.title} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" />
                  <div>
                    <p className="font-semibold text-slate-900">{p.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {p.body}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <PaycheckVisual />
        </div>

        {/* Stat strip */}
        <dl className="mt-12 grid grid-cols-1 gap-6 border-y border-slate-300/70 py-8 sm:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center sm:text-left">
              <dt className="font-serif text-3xl font-bold tracking-tight text-blue-900">
                {stat.value}
              </dt>
              <dd className="mt-1 text-sm text-slate-500">{stat.label}</dd>
            </div>
          ))}
        </dl>

        {/* How it's funded */}
        <div className="mt-12 grid items-center gap-12 lg:grid-cols-2">
          <GrowthShareVisual className="order-last lg:order-first" />
          <div>
            <h3 className="text-xl font-bold text-slate-900">
              How the country funds itself
            </h3>
            <p className="mt-4 leading-relaxed text-slate-600">
              When a company worth more than $50 million grows, the country takes
              a 40% share of just the{" "}
              <span className="font-semibold text-slate-900">new</span> growth —
              paid in non-voting stock, never cash. Nobody is forced to sell,
              founders keep full control, and everything you already own — your
              home, your savings, your 401(k) — is never touched. Add the sales
              tax, and the two together raise $5.8 trillion a year, with every
              figure published where anyone can check it.
            </p>
            <Link
              href="/policy#money"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-900 transition-all hover:gap-2.5"
            >
              Your money questions, answered <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function HealthSection() {
  const points = [
    {
      title: "A private family doctor you choose",
      body: "Everyday care — checkups, vaccines, kids' ear infections, chronic conditions — comes from a doctor you pick, with no copay and no claim forms.",
    },
    {
      title: "Insurance that does its real job",
      body: "Your private insurance keeps running the show for major care, but stops paying for routine visits — so premiums fall roughly 40% and go back to covering the big, rare events.",
    },
    {
      title: "Honest prices you can actually see",
      body: "Every hospital and specialist must post real, all-in prices — and the posted price is legally binding. No surprise bills, no $80 aspirin, ever.",
    },
  ];

  const stats = [
    { value: "$0", label: "everyday care with your family doctor" },
    { value: "~40%", label: "lower private insurance premiums" },
    { value: "$930B", label: "saved a year — competition, not rationing" },
  ];

  return (
    <section id="healthcare" className="scroll-mt-20 border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-red-800">
            <HeartPulse className="h-4 w-4" />
            Overhaul 2 · Healthcare
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Healthcare That Takes Care of People
          </h2>
          <p className="mt-4 leading-relaxed text-slate-600">
            Health care has become a maze of paperwork where providers profit
            when you&rsquo;re sick and insurers profit by saying no. We rebuild it
            around a simpler idea: real care for people, at prices you can
            actually see. Costs fall through competition and transparency — not
            rationing — while a private family doctor looks after the everyday and
            your insurance goes back to covering the big events it was built for.
          </p>
        </div>

        {/* What it means for your family */}
        <div className="mt-14 grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h3 className="text-xl font-bold text-slate-900">
              What changes for your family
            </h3>
            <ul className="mt-6 space-y-5">
              {points.map((p) => (
                <li key={p.title} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                  <div>
                    <p className="font-semibold text-slate-900">{p.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {p.body}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <PremiumVisual />
        </div>

        {/* Stat strip */}
        <dl className="mt-12 grid grid-cols-1 gap-6 border-y border-slate-300/70 py-8 sm:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center sm:text-left">
              <dt className="font-serif text-3xl font-bold tracking-tight text-red-800">
                {stat.value}
              </dt>
              <dd className="mt-1 text-sm text-slate-500">{stat.label}</dd>
            </div>
          ))}
        </dl>

        {/* How care is delivered */}
        <div className="mt-12 grid items-center gap-12 lg:grid-cols-2">
          <TwoDoorsVisual className="order-last lg:order-first" />
          <div>
            <h3 className="text-xl font-bold text-slate-900">
              How care is delivered
            </h3>
            <p className="mt-4 leading-relaxed text-slate-600">
              Care splits into two doors. Everyday care goes to your own family
              doctor — who earns a bonus when you actually get healthier, so the
              sickest patients become the ones doctors most want to help. Major
              care stays in a fully private market where every price is posted up
              front and binding, and families in the bottom 40% of incomes get a
              voucher to buy the exact same insurance as everyone else. No
              separate clinics, no second-rate care.
            </p>
            <Link
              href="/policy#health"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-red-800 transition-all hover:gap-2.5"
            >
              Your health questions, answered <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function BudgetSection() {
  return (
    <section className="border-y border-slate-200 bg-mist">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
              The Math, In Public
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
              Does It Actually Add Up? Here&rsquo;s the Receipt.
            </h2>
            <p className="mt-4 leading-relaxed text-slate-600">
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
                    <tr key={row.category} className="border-b border-slate-100 last:border-0">
                      <td className="py-2.5 pr-3 font-semibold text-slate-800">{row.category}</td>
                      <td className="py-2.5 pr-3 text-xs text-slate-500">{row.metric}</td>
                      <td
                        className={cn(
                          "py-2.5 text-right tabular-nums",
                          row.amount >= 0 ? "font-semibold text-blue-800" : "text-slate-600"
                        )}
                      >
                        {row.amount >= 0 ? "+" : "−"}${Math.abs(row.amount).toLocaleString()}B
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-3 text-xs text-slate-500">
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
    emerald: "border-blue-200 bg-blue-50/60",
    cyan: "border-red-200 bg-red-50/60",
    amber: "border-amber-200 bg-amber-50/60",
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          What It Means for Someone Like You
        </h2>
        <p className="mt-4 text-slate-600">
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
              <PolicyIcon name={p.icon} className="h-5 w-5 text-slate-700" />
            </span>
            <h3 className="mt-4 text-lg font-bold text-slate-900">{p.name}</h3>
            <p className="text-xs font-semibold text-slate-500">{p.role}</p>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-700">
              &ldquo;{p.punchline}&rdquo;
            </p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 transition-all group-hover:gap-2.5 group-hover:text-slate-900">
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
    emerald: "text-blue-900",
    cyan: "text-red-800",
    violet: "text-amber-700",
  };

  return (
    <section className="border-t border-slate-200">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
              One Careful Step at a Time
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
              A 10-Year Transition. No Sudden Shocks.
            </h2>
          </div>
          <Link
            href="/roadmap"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-900 hover:text-blue-950"
          >
            Full roadmap <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {ROADMAP.map((phase) => (
            <Link
              key={phase.phase}
              href="/roadmap"
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-colors hover:border-slate-300"
            >
              <span
                className={cn(
                  "text-xs font-bold uppercase tracking-[0.2em]",
                  accents[phase.accent]
                )}
              >
                Phase {phase.phase} · {phase.years}
              </span>
              <h3 className="mt-3 text-lg font-bold text-slate-900">{phase.name}</h3>
              <p className="mt-2 text-sm text-slate-600">{phase.goal}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
