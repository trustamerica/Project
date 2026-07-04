"use client";

import { useState, type FormEvent } from "react";
import { BadgeCheck, Building2, ClipboardCheck, Scale } from "lucide-react";

const ROLES = [
  {
    id: "auditor",
    title: "Trust Auditor",
    icon: ClipboardCheck,
    description:
      "Monitor Restricted Market blind auctions and verify clearing-price integrity. The OTV doesn't audit receipts — it monitors markets.",
  },
  {
    id: "appraiser",
    title: "Valuation Appraiser",
    icon: Scale,
    description:
      "Apply the Book Value Formula Option (4x Revenue / 15x EBITDA) for companies opting out of auction pricing.",
  },
] as const;

export function OtvForm() {
  const [role, setRole] = useState<(typeof ROLES)[number]["id"]>("auditor");
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div id="otv" className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-100">
          <Building2 className="h-5 w-5 text-red-700" />
        </span>
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            Join an OTV Working Group
          </h2>
          <p className="text-xs text-slate-500">
            The Office of Trust Valuation replaces the legacy IRS model — and
            it&rsquo;s your neighbors who will run it
          </p>
        </div>
      </div>

      {submitted ? (
        <div className="mt-8 flex flex-col items-center rounded-xl border border-blue-300 bg-blue-50 p-10 text-center">
          <BadgeCheck className="h-12 w-12 text-blue-800" />
          <h3 className="mt-4 text-lg font-bold text-slate-900">
            Application received
          </h3>
          <p className="mt-2 max-w-md text-sm text-slate-600">
            Your application to the{" "}
            <span className="font-bold text-blue-900">
              {ROLES.find((r) => r.id === role)?.title}
            </span>{" "}
            working group has been logged (mockup). When the OTV charters its
            first regional chapters, applicants are contacted in submission
            order.
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="mt-6 text-sm font-semibold text-blue-900 hover:text-blue-950"
          >
            Submit another application
          </button>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="mt-6 space-y-6">
          <div className="grid gap-3 sm:grid-cols-2">
            {ROLES.map((r) => (
              <label
                key={r.id}
                className="flex cursor-pointer flex-col rounded-xl border border-slate-200 bg-white p-5 transition-colors has-[:checked]:border-red-500 has-[:checked]:bg-red-50"
              >
                <div className="flex items-center justify-between">
                  <r.icon className="h-5 w-5 text-red-700" />
                  <input
                    type="radio"
                    name="otv-role"
                    checked={role === r.id}
                    onChange={() => setRole(r.id)}
                    className="accent-red-700"
                  />
                </div>
                <span className="mt-3 font-bold text-slate-900">{r.title}</span>
                <span className="mt-1.5 text-xs leading-relaxed text-slate-500">
                  {r.description}
                </span>
              </label>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="otv-name" className="text-sm font-semibold text-slate-700">
                Full name
              </label>
              <input
                id="otv-name"
                required
                type="text"
                placeholder="Jane Q. Citizen"
                className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-red-600 focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="otv-email" className="text-sm font-semibold text-slate-700">
                Email
              </label>
              <input
                id="otv-email"
                required
                type="email"
                placeholder="you@example.com"
                className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-red-600 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="otv-background" className="text-sm font-semibold text-slate-700">
              Relevant background
            </label>
            <textarea
              id="otv-background"
              rows={3}
              placeholder="Accounting, market analysis, claims adjustment, actuarial work, software auditing…"
              className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-red-600 focus:outline-none"
            />
            <p className="mt-2 text-xs text-slate-500">
              Former insurance administrators are explicitly welcome: the $50B
              Administrative Dampening Fund retrains claims adjusters and denial
              managers as Patient Advocates and Trust Auditors.
            </p>
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-lg bg-red-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-800"
          >
            <BadgeCheck className="h-4 w-4" />
            Apply to the working group
          </button>
        </form>
      )}
    </div>
  );
}
