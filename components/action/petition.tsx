"use client";

import { useState, type FormEvent } from "react";
import { FileSignature, PartyPopper, Users } from "lucide-react";

const MOCK_SIGNATURE_BASE = 2_184_307;

export function Petition() {
  const [submitted, setSubmitted] = useState(false);
  const [count, setCount] = useState(MOCK_SIGNATURE_BASE);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setCount((c) => c + 1);
  };

  return (
    <div
      id="petition"
      className="scroll-mt-24 rounded-2xl border border-blue-300 bg-gradient-to-br from-blue-50 via-paper to-amber-50 p-6 shadow-sm sm:p-10"
    >
      <div className="grid items-center gap-8 lg:grid-cols-2">
        <div>
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-900">
            <FileSignature className="h-4 w-4" />
            The Shareholder Petition
          </span>
          <h2 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Add your name. This country belongs to you, too.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-600">
            The petition asks Congress to charter the American Shareholder
            Trust and the American Healthcare Trust: stop taxing paychecks,
            fund the nation through a 40% share of equity growth, and make
            sure every family has a doctor they can afford to see.
          </p>
          <p className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-slate-700">
            <Users className="h-4 w-4 text-blue-800" />
            <span className="tabular-nums font-bold text-blue-900">
              {count.toLocaleString()}
            </span>
            neighbors have signed (mockup)
          </p>
        </div>

        {submitted ? (
          <div className="flex flex-col items-center rounded-xl border border-blue-300 bg-white p-10 text-center shadow-sm">
            <PartyPopper className="h-12 w-12 text-blue-800" />
            <h3 className="mt-4 text-lg font-bold text-slate-900">
              You&rsquo;re on the record.
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Signature #{count.toLocaleString()} logged. Thanks for standing
              with your neighbors.
            </p>
          </div>
        ) : (
          <form
            onSubmit={onSubmit}
            className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <div className="grid gap-4">
              <div>
                <label htmlFor="pt-name" className="text-sm font-semibold text-slate-700">
                  Full name
                </label>
                <input
                  id="pt-name"
                  required
                  type="text"
                  placeholder="Jane Q. Citizen"
                  className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="pt-email" className="text-sm font-semibold text-slate-700">
                  Email
                </label>
                <input
                  id="pt-email"
                  required
                  type="email"
                  placeholder="you@example.com"
                  className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="pt-zip" className="text-sm font-semibold text-slate-700">
                  ZIP code
                </label>
                <input
                  id="pt-zip"
                  required
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]{5}"
                  placeholder="12345"
                  className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="mt-1 rounded-lg bg-blue-800 px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-blue-900"
              >
                Sign the Shareholder Petition
              </button>
              <p className="text-[11px] leading-relaxed text-slate-400">
                Mockup form — no data is transmitted or stored.
              </p>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
