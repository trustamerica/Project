I am starting from a blank folder. I want to build a highly polished, interactive political action and policy advocacy website for the "Trust America Project." The goal of the site is to present a radical "Clean Slate" economic and social operating system built around two pillars: The American Shareholder Trust (AST) and the American Healthcare Trust (AHT). 

Tech Stack: 
- Next.js (App Router, React)
- Tailwind CSS (Modern, high-contrast, impactful UI: Dark mode default, neon accent colors like emerald green for growth and cyan for tech to emphasize a modern, non-partisan, sovereign fund aesthetic)
- Lucide React for iconography
- Shadcn UI or simple accessible components

Please initialize the project, handle the file structure, configuration files, and build out the following core pillars with rich mockup data and actual policy parameters:

1. Dynamic Homepage
- Hero Section: A bold statement: "A New Economic Operating System for the United States." Abolish Income Tax. Fund the nation through equity growth. Provide universal healthcare. Primary CTA: "Explore the Blueprints." Secondary CTA: "Sign the Shareholder Petition."
- The Dual Engines Dashboard: A highly interactive visual component showcasing the two revenue engines of the AST:
  * Engine A (The Sovereign Equity Fund): Captures 40% of corporate equity growth paid "In-Kind" via non-voting shares. No forced liquidations.
  * Engine B (The Liquidity Pump): A 20% Standard Digital Sales Tax paired with a 22% Cash Surcharge to eliminate grey markets.
- Live "Impact Tracker" Counter:
  * Total Citizen's Dividends Distributed (Mockup ticking counter reflecting a monthly dividend that fully offsets the poverty line).
  * National Health Outlay Savings Counter (Showing a real-time shift down from a $2.15T Status Quo liability to a $1.22T optimized AHT liability—a permanent $930 Billion structural reduction).

2. Interactive Policy & Proposals Hub
Categorize the hub into two explicit core trusts, featuring dynamic client-side filtering by state ("Drafting", "Active Campaign", "Passed"):

- Pillar 1: The American Shareholder Trust (AST)
  * Feature the "Autopilot Thresholds" page: Detail the Personal Wealth Trigger (150x National Median Wealth ≈ $29M) and the Business Scale Dual-Triggers (Gross Revenue > $50M OR Operating Expenses > $40M).
  * Feature the "International Access Model" page: Detail how global corporations are taxed based on US-to-Global sales ratios ($Taxable~Equity = Global~Equity \times \frac{US~Sales}{Global~Sales}$), rendering tax havens obsolete.
  * Feature the "Legacy Savings Credit": Explain the 20% digital tax credit granted to retirees on Day 1 to avoid double-taxation on existing wealth.

- Pillar 2: The American Healthcare Trust (AHT)
  * Feature the "Bifurcation Model": Detail Tier 1 (Universal Primary Care, $1,000/capita capitation model, free at point of service) and Tier 2 (Open Market Specialty Care driven by mandatory API pricing transparency pushed to the "AHT Oracle").
  * Feature the "Cryptographic Defenses" page: Document the "Referral Token" (JWT/Dilithium signature bridge between Tier 1 and Tier 2) and the physical "AHT Smart Card" hardware wallet with its "Proof of Presence" 5-meter anti-fraud check.

- Dynamic Proposal Template Layout:
  * Problem Statement vs. "Clean Slate" Architecture.
  * Interactive "Calculate Your Dividend & Wages" calculator module: Let users input their current salary and employer health benefit to simulate the "Compensation Preservation Protocol" (CPP) automatically converting employer premium costs into a direct wage increase (e.g., automatically shifting a $50,000 salary + $15,000 health premium into a clean $65,000 baseline cash wage).

3. "Take Action" Dashboard / Mobilization Page
- Interactive Action Cards:
  * "Draft a Letter to Your Rep": A mockup text generator that writes to legislators demanding the passage of the "Wage Clawback Clause" and the 100% "Unjust Enrichment Tax" on corporations attempting to retain health insurance savings instead of passing them to labor.
  * "Join an OTV Working Group": Application form to become an auditor or appraiser for the Office of Trust Valuation, replacing the legacy IRS model.
- User Persona Interactive Flows: Include a toggleable "How it Affects You" slider showcasing standard user stories:
  * "Sarah the Startup Founder": Explaining the "Golden Runway" (paying 0% tax until hitting the $50M revenue threshold).
  * "Martha the Retiree": Explaining the "Assisted Mode Protocol" where healthcare providers serve as digital proxies using physical Smart Cards.
  * "Joe the Worker": Showing an automatic pay increase via the Compensation Preservation Protocol.

Please set up the initial responsive layout, global navigation, and the core routing infrastructure. Keep the code modular, type-safe, and cleanly separated between presentation components and policy data stores.
### 4. Specific Domain Context & Data Fixtures (Policy Guardrails)

To ensure the copy and data visualizations are highly compelling and informative, use the following exact parameters, technical specifications, and user narratives across the components:

#### A. Core Trust Definitions & Copy Requirements
- **The American Shareholder Trust (AST):** Frame this not as a tax, but as a "National Equity Endowment." The messaging must emphasize that by taking a 40% stake in *growth* (not existing wealth) paid in non-voting shares, the government becomes a passive partner in the nation's success. Use the phrase: "A transition from adversarial Taxpayer to cooperative Shareholder."
- **The American Healthcare Trust (AHT):** Avoid terms like "Medicare for All" or "Socialized Medicine." Frame it as "Universal Primary Maintenance with an Open Market Specialty Capitalist Framework." The core narrative is the *Bifurcation of Care*—treating routine maintenance as a public utility and complex specialty care as a hyper-transparent, competitive market.

#### B. The "How It Works" Data Dictionary (For Components & Calculators)
When rendering tooltips, charts, or the calculation engine, use these exact parameters:
- **Engine A (Sovereign Equity Fund):**
  * Rate: 40% of annual appreciation.
  * Base Asset Class: Corporate Equity and Business Net Worth.
  * Systemic Shield: 100% Non-Voting Shares, immediately swapped via a blind algorithm into a Total Market Index managed by the Office of Trust Valuation (OTV) to prevent state interference.
- **Engine B (The Liquidity Pump):**
  * Standard Digital Consumption Rate: 20%.
  * Physical Cash Surcharge: 22% (Designed to create behavioral loss-aversion and combat the grey market).
  * Housing Protection Surcharge: 50% on the transfer of non-primary residential real estate or raw investment land (To prevent capital from fleeing the stock market to speculate on neighborhoods).
- **AHT Cost Structure:**
  * Tier 1 (Universal Primary Care): Budgeted at $1,000 per capita/year paid via a Risk-Adjusted Capitation + Health Delta Bonus model (Doctors are paid to improve biometrics, not chase volume).
  * Tier 2 (Solvency Voucher Program): A risk-adjusted $5,000/year voucher for the bottom 40% of income earners to purchase private specialty insurance, ensuring equal market access.

#### C. Dedicated User Persona Mapping (For the "Impact Explorer" Component)
Build an interactive tabs component or carousel showcasing how the operating system dynamically adapts to three specific American personas:

1. **"Joe the Worker" (The Compensation Preservation Protocol):**
   - *Status Quo:* Earns a $50,000 salary while his employer pays $15,000 behind the scenes for a private health insurance premium. Total comp load: $65,000.
   - *The AST/AHT Shift:* Private premiums are abolished on Day 1. The Fair Labor Standards Act mandates that his baseline cash salary automatically adjusts to $65,000. Joe gets an immediate cash raise, while the employer's total cash outflow remains net-neutral. Any employer retaining the savings faces a 120% "Unjust Enrichment Tax" clawback.

2. **"Sarah the Startup Founder" (The Golden Runway):**
   - *Status Quo:* Constantly balances cash flow, paying punitive payroll and corporate income taxes while trying to reinvest every dollar into R&D to compete globally.
   - *The AST/AHT Shift:* Pays 0% corporate tax, 0% capital gains, and 0% equity dilution until her company triggers the business scale threshold (Gross Revenue > $50M OR Operating Expenses > $40M). When she crosses it, she owes zero cash; her tax is a dilution event, issuing Class B non-voting shares to the Trust while she retains 100% operational control.

3. **"Martha the Retiree" (The Analog Hardware Layer & Legacy Protection):**
   - *Status Quo:* Terrified that a new consumption tax will double-tax the retirement savings she already paid income tax on over a 40-year career.
   - *The AST/AHT Shift:* On V-Day, Martha registers her post-tax savings and receives an immediate 20% digital "Legacy Savings Credit" to completely offset the Sales Tax at checkout. For healthcare, she doesn't use smartphone apps; she uses a physical, high-density QR "AHT Smart Card" hardware wallet. Her local clinic's staff acts as her "Digital Proxy" via Assisted Mode, writing her cryptographically signed PCP Referral Tokens directly to her physical card chip.

### 5. Implementation Roadmap Visuals
Ensure the timeline component utilizes a clean, 3-phase horizontal layout tracking the "Strangler Fig" transition strategy:
- **Phase 1: The Soft Launch (Years 1-3):** Infrastructure construction. The AHT Oracle Pricing API goes live in read-only mode. NIST FIPS 203/204 Post-Quantum Encryption standards (CRYSTALS-Kyber and Dilithium signatures) become mandatory for all Health Record systems.
- **Phase 2: The Bridge (Years 4-6):** Targeted opening of Free Primary Care for minors (0-18) and pre-retirees (55-65). Private Tier 2 specialty premiums drop by 40% because they no longer cover routine primary care.
- **Phase 3: The Sunset (Years 7-10):** Tier 1 expands to all citizens. The corporate tax deduction for legacy employer-based insurance is repealed. A $50 Billion "Administrative Dampening Fund" launches to transition redundant insurance paper-pushers into Patient Advocates or Trust Auditors.
