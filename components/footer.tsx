import Link from "next/link";
import { BrandMark } from "@/components/logo";
import { CONTACT_EMAIL } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-mist">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-900">
                <BrandMark className="h-4 w-4 text-paper" />
              </span>
              <span className="font-serif text-sm font-bold text-slate-900">
                Trust America Project
              </span>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-600">
              A common-sense plan for the country we share: stop taxing
              hard work, let everyone own a piece of America&rsquo;s success,
              and make sure a doctor&rsquo;s visit never bankrupts a family.
            </p>
          </div>
          <div>
            <h3 className="font-sans text-xs font-bold uppercase tracking-wider text-slate-500">
              The Plan
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/policy#money" className="text-slate-600 hover:text-blue-900">
                  American Shareholder Trust
                </Link>
              </li>
              <li>
                <Link href="/policy#health" className="text-slate-600 hover:text-red-800">
                  American Healthcare Trust
                </Link>
              </li>
              <li>
                <Link href="/roadmap" className="text-slate-600 hover:text-slate-900">
                  Implementation Roadmap
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-sans text-xs font-bold uppercase tracking-wider text-slate-500">
              Get Involved
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/action" className="text-slate-600 hover:text-slate-900">
                  Take Action
                </Link>
              </li>
              <li>
                <Link href="/action#letter" className="text-slate-600 hover:text-slate-900">
                  Write to Your Representative
                </Link>
              </li>
              <li>
                <Link href="/action#otv" className="text-slate-600 hover:text-slate-900">
                  Join a Working Group
                </Link>
              </li>
              <li>
                <Link href="/action#petition" className="text-slate-600 hover:text-slate-900">
                  Get Email Updates
                </Link>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-slate-600 hover:text-blue-900"
                >
                  {CONTACT_EMAIL}
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-300/70 pt-8 sm:flex-row sm:items-center">
          <p className="text-xs text-slate-500">
            Trust America Project — Official Policy Record 001-AST (Rev 14.0) ·
            A citizen policy proposal, not enacted law.
          </p>
          <p className="text-xs text-slate-500">
            Non-partisan. Built for neighbors, not insiders.
          </p>
        </div>
      </div>
    </footer>
  );
}
