# Trust America Project

A polished, interactive political action and policy advocacy website presenting the
**"Clean Slate"** economic and social operating system, built on two pillars:

- **The American Shareholder Trust (AST)** — a National Equity Endowment funding the
  nation through a 40% in-kind stake in equity *growth*, replacing the Income Tax.
- **The American Healthcare Trust (AHT)** — Universal Primary Maintenance with an
  Open Market Specialty framework (the Bifurcation of Care).

## Tech Stack

- [Next.js 15](https://nextjs.org/) (App Router, React 19, TypeScript, static export)
- [Tailwind CSS 4](https://tailwindcss.com/) — patriotic light theme: navy primary, flag-red secondary, gold accents
- [Lucide React](https://lucide.dev/) iconography

## Getting Started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export → out/
```

## Deploying to Cloudflare Pages

The site is a fully static export (`output: "export"` in `next.config.ts`) — no
server, no backend, no environment variables.

1. Push this repository to GitHub (or GitLab).
2. In the Cloudflare dashboard: **Workers & Pages → Create → Pages → Connect to Git**.
3. Use these build settings:
   - **Framework preset:** Next.js (Static HTML Export)
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
4. Deploy. Every push to `main` redeploys automatically.

All visitor interaction happens through the visitor's own mail client via
`mailto:` links to **info@trustamericaproject.com** — signing the petition /
subscribing to updates and applying to an OTV working group both open a
pre-written email. No data is collected or stored by the site itself.

## Site Map

| Route | Description |
| --- | --- |
| `/` | Hero, interactive **Dual Engines Dashboard**, projected **Impact Tracker** figures, Reconciliation Ledger, roadmap teaser |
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

All calculators and generators run entirely client-side; the petition/email-signup
and working-group forms hand off to the visitor's own mail client via `mailto:`.
The site transmits and stores nothing.
