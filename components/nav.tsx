"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { BrandMark } from "@/components/logo";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/policy", label: "The Plan" },
  { href: "/roadmap", label: "Roadmap" },
  { href: "/action", label: "Take Action" },
];

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-paper/90 backdrop-blur-xl">
      {/* Flag stripe — red, white, and blue across the top of every page */}
      <div aria-hidden className="flex h-1">
        <span className="flex-1 bg-red-700" />
        <span className="flex-1 bg-paper" />
        <span className="flex-1 bg-blue-900" />
      </div>
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-900">
            <BrandMark className="h-5 w-5 text-paper" />
          </span>
          <span className="font-serif text-sm font-bold leading-tight tracking-tight text-slate-900">
            Trust America
            <span className="block font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
              Project
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-md px-3.5 py-2 text-sm font-semibold transition-colors",
                isActive(link.href)
                  ? "bg-blue-900/10 text-blue-950"
                  : "text-slate-600 hover:bg-slate-900/5 hover:text-slate-900"
              )}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/action#petition"
            className="ml-3 rounded-md bg-blue-800 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-900"
          >
            Sign the Petition
          </Link>
        </div>

        <button
          type="button"
          className="rounded-md p-2 text-slate-600 hover:bg-slate-900/5 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-slate-200 bg-paper px-4 pb-4 pt-2 md:hidden">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={cn(
                "block rounded-md px-3 py-2.5 text-sm font-semibold",
                isActive(link.href)
                  ? "bg-blue-900/10 text-blue-950"
                  : "text-slate-600 hover:bg-slate-900/5 hover:text-slate-900"
              )}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/action#petition"
            onClick={() => setOpen(false)}
            className="mt-2 block rounded-md bg-blue-800 px-3 py-2.5 text-center text-sm font-semibold text-white"
          >
            Sign the Petition
          </Link>
        </div>
      )}
    </header>
  );
}
