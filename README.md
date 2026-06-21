# Trust America Project

A polished, interactive political action and policy advocacy website presenting the
**"Clean Slate"** economic and social operating system, built on two pillars:

- **The American Shareholder Trust (AST)** — a National Equity Endowment funding the
  nation through a 40% in-kind stake in equity *growth*, replacing the Income Tax.
- **The American Healthcare Trust (AHT)** — Universal Primary Maintenance with an
  Open Market Specialty framework (the Bifurcation of Care).

## Tech Stack

- [Next.js 15](https://nextjs.org/) (App Router, React 19, TypeScript)
- [Tailwind CSS 4](https://tailwindcss.com/) — dark mode default, emerald/cyan neon accents
- [Lucide React](https://lucide.dev/) iconography

## Getting Started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Site Map

| Route | Description |
| --- | --- |
| `/` | Hero, interactive **Dual Engines Dashboard**, live **Impact Tracker** counters, Reconciliation Ledger, roadmap teaser |
| `/policy` | Policy & Proposals Hub — client-side filtering by pillar (AST/AHT) and status (Drafting / Active Campaign / Passed) |
| `/policy/[slug]` | Dynamic proposal blueprint: Problem Statement vs. Clean Slate Architecture, key facts, deep-dive sections, and the **CPP wage calculator** |
| `/roadmap` | 3-phase horizontal "Strangler Fig" implementation timeline (Years 1–10) |
| `/action` | Mobilization dashboard: Shareholder Petition, **letter-to-your-rep generator**, OTV working-group application, and the persona **Impact Explorer** (Joe / Sarah / Martha) |

## Architecture

Presentation components are cleanly separated from the policy data store:

- `lib/policy-data.ts` — single typed source of truth for every policy parameter,
  proposal, persona narrative, and roadmap phase (sourced from the AST Policy Record
  Rev 14.0, the AHT dossier, and the AHT/AST Financial Reconciliation).
- `components/` — presentation only; interactive pieces (`"use client"`) are isolated
  from static server components.
- `app/` — App Router pages; proposal pages are statically generated via
  `generateStaticParams`.

All counters, forms, and generators are client-side mockups — no data is transmitted
or stored.
