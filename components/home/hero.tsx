import Link from "next/link";
import { ArrowRight, Handshake, Users } from "lucide-react";
import { PaycheckVisual } from "@/components/visuals/paycheck-visual";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Soft morning-light wash */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-amber-100/50 via-transparent to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 sm:pt-24 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-300 bg-amber-100 px-4 py-1.5 text-xs font-semibold text-amber-900">
              <Handshake className="h-3.5 w-3.5" />
              A plan you can actually read — every number public
            </span>

            <h1 className="mt-7 text-4xl font-bold leading-tight tracking-tight text-stone-900 sm:text-5xl lg:text-[3.4rem]">
              What if you kept your{" "}
              <span className="text-green-800">whole paycheck</span>?
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-stone-600">
              No income tax. No payroll tax. Nothing owed by a small business
              until it grows into a giant. Healthcare made affordable by
              competition and honest, posted prices — and a monthly rebate so
              you&rsquo;re <em className="not-italic font-semibold text-stone-900">never</em>{" "}
              taxed on the necessities of life. Every number is published where
              anyone can check it.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/policy"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-green-700 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-green-900/10 transition-colors hover:bg-green-800"
              >
                See how it works — 2 minutes
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/action"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-stone-300 bg-white px-6 py-3.5 text-sm font-semibold text-stone-800 shadow-sm transition-colors hover:border-stone-400 hover:bg-stone-50"
              >
                <Users className="h-4 w-4 text-sky-700" />
                Would it help my family?
              </Link>
            </div>

            <dl className="mt-12 grid max-w-xl grid-cols-3 gap-4 border-t border-stone-300/70 pt-7">
              {[
                { value: "$0", label: "income tax on your paycheck" },
                { value: "$0", label: "tax until a business hits $50M" },
                { value: "$0", label: "tax on life's necessities" },
              ].map((stat) => (
                <div key={stat.label}>
                  <dt className="font-serif text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
                    {stat.value}
                  </dt>
                  <dd className="mt-1 text-xs text-stone-500">{stat.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <PaycheckVisual />
        </div>
      </div>
    </section>
  );
}
