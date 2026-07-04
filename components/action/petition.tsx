"use client";

import { useState, type FormEvent } from "react";
import { FileSignature, MailCheck, Send } from "lucide-react";
import { CONTACT_EMAIL, mailtoHref } from "@/lib/site";

export function Petition() {
  const [name, setName] = useState("");
  const [zip, setZip] = useState("");
  const [drafted, setDrafted] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = "Add my name — Shareholder Petition";
    const body =
      `Please add my name to the Shareholder Petition and keep me posted with email updates from the Trust America Project.\n\n` +
      `Name: ${name}\nZIP code: ${zip}`;
    window.location.href = mailtoHref(subject, body);
    setDrafted(true);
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
          <p className="mt-4 text-sm leading-relaxed text-slate-600">
            Signing sends one email to the project. Your name goes on the
            petition, and you&rsquo;ll get occasional updates as the plan moves
            forward — nothing more, and you can opt out any time.
          </p>
        </div>

        {drafted ? (
          <div className="flex flex-col items-center rounded-xl border border-blue-300 bg-white p-10 text-center shadow-sm">
            <MailCheck className="h-12 w-12 text-blue-800" />
            <h3 className="mt-4 text-lg font-bold text-slate-900">
              One step left — hit Send.
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              We opened a ready-to-send email in your mail app. Press Send and
              you&rsquo;re on the record. If nothing opened, email your name
              and ZIP to{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-semibold text-blue-900 underline decoration-blue-300 underline-offset-2 hover:text-blue-950"
              >
                {CONTACT_EMAIL}
              </a>
              .
            </p>
            <button
              type="button"
              onClick={() => setDrafted(false)}
              className="mt-6 text-sm font-semibold text-blue-900 hover:text-blue-950"
            >
              Back to the form
            </button>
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
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jane Q. Citizen"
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
                  value={zip}
                  onChange={(e) => setZip(e.target.value)}
                  placeholder="12345"
                  className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="mt-1 inline-flex items-center justify-center gap-2 rounded-lg bg-blue-800 px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-blue-900"
              >
                <Send className="h-4 w-4" />
                Sign the petition &amp; get updates
              </button>
              <p className="text-[11px] leading-relaxed text-slate-400">
                Opens a pre-written email to {CONTACT_EMAIL} in your own mail
                app — you see exactly what&rsquo;s sent, and nothing is
                collected behind the scenes.
              </p>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
