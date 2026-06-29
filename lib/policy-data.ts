/**
 * Trust America Project — Policy Data Store
 *
 * Single source of truth for all policy parameters, proposal content,
 * persona narratives, and roadmap data. Sourced from:
 *  - AST Official Policy Record 001-AST (Rev 14.0 — Legislative Master)
 *  - AHT "Clean Slate" Architecture Dossier
 *  - AHT/AST Financial Reconciliation Assessment
 */

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type Pillar = "AST" | "AHT";

export type ProposalStatus = "Drafting" | "Active Campaign" | "Passed";

export interface KeyFact {
  label: string;
  value: string;
  detail?: string;
}

export interface ProposalSection {
  heading: string;
  body: string;
  bullets?: { title: string; text: string }[];
}

export interface Proposal {
  slug: string;
  pillar: Pillar;
  status: ProposalStatus;
  title: string;
  tagline: string;
  summary: string;
  /** The everyday-language layer: what this means for a regular person. */
  plain: {
    headline: string;
    body: string;
  };
  icon: string; // lucide icon key resolved in components
  featured: boolean;
  problem: {
    title: string;
    body: string;
    points: string[];
  };
  cleanSlate: {
    title: string;
    body: string;
    points: string[];
  };
  keyFacts: KeyFact[];
  sections: ProposalSection[];
}

// ---------------------------------------------------------------------------
// Core constants — the "How It Works" Data Dictionary
// ---------------------------------------------------------------------------

export const CORE_PARAMS = {
  engineA: {
    name: "Engine A — The Sovereign Equity Fund",
    rate: 0.4,
    rateLabel: "40% of annual appreciation",
    baseAssetClass: "Corporate Equity & Business Net Worth",
    taxBase: 62.2, // $T — total US market cap
    growthAssumption: 0.08,
    projectedRevenue: 2.0, // $T / year
    systemicShield:
      "100% Non-Voting Shares, immediately swapped via a blind algorithm into a Total Market Index managed by the Office of Trust Valuation (OTV) to prevent state interference.",
  },
  engineB: {
    name: "Engine B — The Liquidity Pump",
    digitalRate: 0.2,
    digitalRateLabel: "20% Standard Digital Consumption Rate",
    cashSurcharge: 0.22,
    cashSurchargeLabel: "22% Physical Cash Surcharge",
    housingSurcharge: 0.5,
    housingSurchargeLabel: "50% Housing Protection Surcharge",
    taxBase: 19.0, // $T — US personal consumption expenditure
    projectedRevenue: 3.8, // $T / year
  },
  thresholds: {
    personalWealthMultiple: 150,
    personalWealthApprox: 29_000_000,
    businessRevenueTrigger: 50_000_000,
    businessExpenseTrigger: 40_000_000,
  },
  aht: {
    tier1PerCapita: 1000,
    tier1Population: 340_000_000,
    tier1TotalCost: 340, // $B
    tier2VoucherAmount: 5000,
    tier2Beneficiaries: 136_000_000,
    tier2TotalCost: 680, // $B
    reinsurancePool: 200, // $B
    statusQuoLiability: 2.15, // $T
    ahtLiability: 1.22, // $T
    structuralReduction: 930, // $B
  },
  cpp: {
    unjustEnrichmentRate: 1.0, // 100% of retained savings
    punitiveSurcharge: 0.2, // +20% levy
    wageShiftTotal: 1.5, // $T
    additionalSalesTaxRevenue: 300, // $B
  },
  dividend: {
    annualOutlay: 1.0, // $T / year — poverty-line offset
    description:
      "A monthly rebate that returns the sales tax paid on life's necessities — food, shelter, and energy — before you ever spend it. Not welfare and not means-tested: it is your own money, refunded, so no American is taxed on survival. The same flat rebate goes to every household, rich or poor.",
  },
  reconciliation: [
    { category: "Revenue", metric: "AST Engine A + B", amount: 5800 },
    { category: "Legacy Costs", metric: "Defense, Interest, Infrastructure", amount: -3500 },
    { category: "AHT Costs", metric: "Tier 1 + Tier 2 Vouchers", amount: -1220 },
    { category: "Citizen's Dividend", metric: "Poverty-Line Offset", amount: -1000 },
    { category: "Net Balance", metric: "Structural Surplus", amount: 80 },
  ],
} as const;

// ---------------------------------------------------------------------------
// Pillar framing copy (Section 4A guardrails)
// ---------------------------------------------------------------------------

export const PILLARS: Record<
  Pillar,
  { name: string; frame: string; description: string; accent: "emerald" | "cyan" }
> = {
  AST: {
    name: "The American Shareholder Trust",
    frame: "No Tax on Work. No Tax on Small Business.",
    description:
      "The end of the income tax and the payroll tax. Working Americans keep 100% of what they earn, and no small business owes a dime until it grows into a major corporation. Washington funds itself not by punishing your labor or your savings, but by holding a minority, non-voting stake in big-business growth — paid in stock, never in cash. You become an owner, not a target of the IRS.",
    accent: "emerald",
  },
  AHT: {
    name: "The American Healthcare Trust",
    frame: "Competition, Transparency & Choice — Not Bureaucracy",
    description:
      "Lower healthcare costs through competition, not rationing. Routine care is delivered by private, independent family doctors who are paid for results — not paperwork. All specialty and hospital care stays in a fully private market with publicly posted, legally binding prices, where your private insurance keeps driving every decision. Markets and price transparency do the work that bureaucracy never could.",
    accent: "cyan",
  },
};

// ---------------------------------------------------------------------------
// Proposals
// ---------------------------------------------------------------------------

export const PROPOSALS: Proposal[] = [
  // ====================== PILLAR 1: AST ======================
  {
    slug: "autopilot-thresholds",
    pillar: "AST",
    status: "Active Campaign",
    title: "The Autopilot Thresholds",
    tagline: "Constitutional Indexing — tax triggers no politician can weaponize.",
    summary:
      "All tax triggers are indexed to national economic metrics. The Personal Wealth Trigger sits at 150x National Median Wealth (≈ $29M); the Business Scale Dual-Trigger fires at Gross Revenue > $50M OR Operating Expenses > $40M.",
    plain: {
      headline:
        "These rules only kick in above $29 million — and they can never creep down to you.",
      body: "Every trigger in the plan is tied to how well average Americans are doing, not a number politicians picked in a back room. If you have less than about $29 million, or your business makes under $50 million a year, none of this touches you. And here's the twist: the only way the very wealthy can raise their own tax-free ceiling is to help make everyone else wealthier too.",
    },
    icon: "gauge",
    featured: true,
    problem: {
      title: "Static brackets rot — and get weaponized",
      body: "Legacy tax brackets are set by political horse-trading and silently eroded by inflation. The Alternative Minimum Tax, designed for 155 millionaires in 1969, eventually hit millions of middle-class families. Fixed dollar thresholds always drift downward onto the people they were never meant to touch.",
      points: [
        "Bracket creep quietly raises taxes without a single vote being cast.",
        "Thresholds become bargaining chips, re-traded every election cycle.",
        "Companies game 'Net Revenue' definitions to hide their true scale.",
      ],
    },
    cleanSlate: {
      title: "Index every trigger to the nation's own prosperity",
      body: "The AST hard-codes every threshold to live national metrics via a Constitutional Indexing protocol. No annual votes, no lobbying windows, no drift. The only way for the wealthy to raise their tax-free ceiling is to raise the median wealth of the average citizen.",
      points: [
        "Personal Wealth Trigger: 150x National Median Household Wealth (≈ $29 Million).",
        "Business Trigger A (Revenue): 25x National Mean Business Revenue (≈ $50 Million gross).",
        "Business Trigger B (Expense Backstop): 20x National Mean Business Expenses (≈ $40 Million). Meeting EITHER criterion triggers the mandate.",
      ],
    },
    keyFacts: [
      { label: "Personal Wealth Trigger", value: "150x Median", detail: "≈ $29,000,000 — indexed, not fixed" },
      { label: "Business Trigger A", value: "> $50M", detail: "Gross Revenue (25x national mean)" },
      { label: "Business Trigger B", value: "> $40M", detail: "Operating Expenses (20x national mean)" },
      { label: "Trigger Logic", value: "EITHER / OR", detail: "The Expense Backstop closes the Net Revenue loophole" },
    ],
    sections: [
      {
        heading: "Why the Expense Backstop exists",
        body: "During red-team stress testing, analysts identified a 'Revenue Arbitrage' risk: companies like ad agencies could restructure contracts to report 'Net Revenue' below the $50M threshold while operating at massive scale. The patch is a dual trigger. While revenue definitions can be manipulated, Operating Expenses — payroll, rent, server costs — are hard cash realities. If a company spends $40M a year to operate, it is by definition a large entity.",
      },
      {
        heading: "The alignment mechanism",
        body: "Because the Personal Wealth Trigger is a multiple of median household wealth, the incentives of the ultra-wealthy invert: lifting the bottom half of the country is the only legal way to lift their own exemption ceiling. Prosperity becomes the tax shelter.",
      },
      {
        heading: "The Golden Runway",
        body: "Below the thresholds, founders pay 0% corporate tax, 0% capital gains, and suffer 0% equity dilution. A founder can grow from $0 to $49 Million in revenue paying zero taxes of any kind — making the US the most attractive jurisdiction on earth for new company formation.",
      },
    ],
  },
  {
    slug: "international-access-model",
    pillar: "AST",
    status: "Drafting",
    title: "The International Access Model",
    tagline: "Tax access, not domicile. Tax havens become irrelevant overnight.",
    summary:
      "Global corporations are taxed by Sales Factor Apportionment: Taxable Equity = Global Equity × (US Sales ÷ Global Sales). Where a company is headquartered stops mattering — what matters is access to the American consumer.",
    plain: {
      headline:
        "Foreign mega-companies pay for access to American customers — no more hiding in tax havens.",
      body: "Today, big companies move their headquarters to tiny islands to dodge taxes. Under this plan, it doesn't matter where the paperwork says they live. If 20% of their sales happen here, then 20% of their company counts as American — and they share their growth on that piece like everyone else. Refuse, and they lose access to American customers entirely.",
    },
    icon: "globe",
    featured: true,
    problem: {
      title: "The domicile shell game",
      body: "Multinationals relocate headquarters to Ireland or Bermuda, route profits through letterbox subsidiaries, and pay near-zero tax on enormous American revenue. Every attempt to chase domicile has failed because paper can move faster than law.",
      points: [
        "Profit-shifting drains hundreds of billions from the US base annually.",
        "Domestic companies that can't relocate subsidize those that can.",
        "Enforcement chases paperwork across dozens of jurisdictions.",
      ],
    },
    cleanSlate: {
      title: "Market Access Apportionment",
      body: "The AST ignores where a company is headquartered and focuses on where the revenue comes from. Access to 340 million American consumers is the most valuable commercial privilege on earth — and the AST prices it.",
      points: [
        "Taxable Equity = Global Equity × (US Sales ÷ Global Sales).",
        "US Subsidiary Rule: parents may designate a US legal entity; the tax applies to growth in its book value — avoiding WTO extraterritoriality claims.",
        "The Fallback: refuse to incorporate a US subsidiary and a 100% Market Access tariff applies.",
      ],
    },
    keyFacts: [
      { label: "Formula", value: "Equity × US/Global Sales", detail: "Sales Factor Apportionment" },
      { label: "Tax Havens", value: "Obsolete", detail: "Domicile is ignored entirely" },
      { label: "Compliance Path", value: "US Subsidiary", detail: "Book-value growth of the US entity" },
      { label: "Refusal Penalty", value: "100% tariff", detail: "Market Access duty" },
    ],
    sections: [
      {
        heading: "Case Study: The German Auto Giant",
        body: "A German car company has a Global Market Cap of $100 Billion and sells $20 Billion of cars in the US annually. US Sales ÷ Global Sales = 0.20, so the AST deems 20% of the company's equity ($20 Billion) to be American Equity. If the company's value grows 10%, the Trust claims 40% of that growth on the $20 Billion slice — paid in-kind, like every other AST liability.",
      },
      {
        heading: "Why this survives trade law",
        body: "Rather than taxing the global parent directly — inviting WTO disputes — the US Subsidiary Rule taxes the growth in book value of a domestic legal entity the parent itself designates. The structure is jurisdictionally clean: every nation taxes its own domestic entities.",
      },
    ],
  },
  {
    slug: "legacy-savings-credit",
    pillar: "AST",
    status: "Active Campaign",
    title: "The Legacy Savings Credit",
    tagline: "Your old money was already taxed once. It will not be taxed twice.",
    summary:
      "On V-Day, every citizen registers post-tax savings and receives a 20% digital tax credit. Sales Tax at checkout draws down the credit, not the wallet — existing wealth remains effectively tax-free.",
    plain: {
      headline: "Money you already paid taxes on will never be taxed again. Period.",
      body: "If you've spent decades saving from paychecks that were already taxed, switching to a sales tax could feel like getting taxed twice. So on day one, you register your savings and receive a credit worth 20% of it. When you shop, the sales tax comes out of that credit — not your wallet — until your old savings have stretched exactly as far as they would have before.",
    },
    icon: "shield-check",
    featured: true,
    problem: {
      title: "The double-taxation trap",
      body: "Retirees spent 40 years paying Income Tax on every dollar they saved. A new consumption tax would charge them again the moment they spend it — taxing the same money twice and punishing exactly the people who played by the old rules.",
      points: [
        "A flat consumption switch confiscates ~20% of all post-tax savings overnight.",
        "Seniors on fixed incomes have no future earnings to offset the hit.",
        "Without a bridge, the transition is politically and morally dead on arrival.",
      ],
    },
    cleanSlate: {
      title: "A 20% digital credit, granted on Day 1",
      body: "On V-Day (the AST start date), every citizen registers their cash and post-tax savings balance and receives a digital Tax Credit equal to 20% of that balance. When they buy a car or groceries, the Sales Tax is deducted from this credit — not their wallet.",
      points: [
        "Credit = 20% of registered post-tax savings on V-Day.",
        "Automatically applied at checkout against the Standard Digital Sales Tax.",
        "Old money spends exactly as far as it did under the old regime.",
      ],
    },
    keyFacts: [
      { label: "Credit Rate", value: "20%", detail: "Of registered post-tax savings" },
      { label: "Granted", value: "Day 1 (V-Day)", detail: "Immediate, digital, automatic" },
      { label: "Redemption", value: "At checkout", detail: "Offsets Sales Tax before the wallet is touched" },
      { label: "Effect", value: "Zero double-tax", detail: "Legacy wealth remains tax-free" },
    ],
    sections: [
      {
        heading: "Worked example",
        body: "Martha registers $200,000 of post-tax retirement savings on V-Day. She receives a $40,000 digital Legacy Savings Credit. Every purchase she makes draws its 20% Sales Tax from the credit first. She can spend her entire $200,000 nest egg before paying a single dollar of consumption tax — exactly the purchasing power she had before the transition.",
      },
      {
        heading: "The Variable Estate Tax companion",
        body: "The transition gap is bridged by the Debt-Brake: estates above 150x median wealth (≈ $29M) pay a variable Estate Tax linked to the National Debt — 50% while the debt exists, gliding to 0% once it is retired. Calculated on a 5-Year Census Cycle so emergencies can't be gamed.",
      },
    ],
  },
  {
    slug: "sovereign-equity-fund",
    pillar: "AST",
    status: "Drafting",
    title: "Engine A: The Sovereign Equity Fund",
    tagline: "40% of growth, paid in non-voting shares. No forced liquidations, ever.",
    summary:
      "The Trust captures 40% of annual corporate equity appreciation, paid In-Kind via non-voting shares that are blind-swapped into a Total Market Index. Taxes become a dilution event, not a liquidity event.",
    plain: {
      headline:
        "When big companies grow, the country gets a share of the new growth — paid in stock, never cash.",
      body: "Think of the country as a quiet business partner. When a large company's value grows, 40% of just the new growth goes into a national fund as non-voting shares. Nobody writes a check, nobody is forced to sell, and the owners keep full control of what they built. Your 401(k), your house, and your savings are never part of this.",
    },
    icon: "trending-up",
    featured: false,
    problem: {
      title: "The Flow vs. Stock error of 1913",
      body: "The current code taxes Flow (income) at up to 37% while taxing Stock (wealth accumulation) at 0% until sale. Labor is punished; the 'Buy, Borrow, Die' cycle lets dynastic wealth compound tax-free for generations. Traditional wealth taxes fail too — the Liquidity Trap forces founders to sell their companies just to pay cash bills.",
      points: [
        "Labor taxed up to 37%; unsold capital gains taxed at 0%.",
        "Buy-Borrow-Die: billionaires borrow against stock and never realize gains.",
        "Cash wealth taxes force fire-sales of productive businesses.",
      ],
    },
    cleanSlate: {
      title: "In-kind taxation of growth",
      body: "The AST taxes the accumulation, not the transaction — and accepts payment in newly issued Class B non-voting shares. Cash flow is untouched. Control is untouched. The asymptotic limit guarantees the private sector remains the perpetual 60% majority owner.",
      points: [
        "Rate: 40% of annual appreciation above the valuation baseline.",
        "Payment: 100% non-voting shares — never cash, never forced sales.",
        "Algorithmic Shield: holdings blind-swapped into a Total Market Index; dark pools and randomized TWAP execution prevent front-running.",
      ],
    },
    keyFacts: [
      { label: "Rate", value: "40%", detail: "Of annual equity appreciation" },
      { label: "Payment", value: "In-Kind", detail: "Class B non-voting shares" },
      { label: "Ownership Ceiling", value: "< 40%", detail: "Asymptotic limit — private sector keeps 60%+" },
      { label: "Projected Revenue", value: "$2.0T/yr", detail: "On a $62.2T base at 8% growth" },
    ],
    sections: [
      {
        heading: "The OTV and the Restricted Market",
        body: "The Office of Trust Valuation replaces the IRS. It doesn't audit receipts; it monitors markets. Companies crossing the threshold list on the AST Restricted Market — a low-cost digital blind auction ('Public Lite') where employees and accredited investors set a transparent clearing price.",
      },
      {
        heading: "The Buy-Back anti-fraud mechanism",
        body: "What stops an owner from rigging the price to $1? The Trust retains a Call Option: list at $1/share and the Trust may buy the entire company at $1/share. Owners are terrified of losing their company for pennies — greed enforces honesty.",
      },
      {
        heading: "The Formula Option",
        body: "To prevent valuation gridlock, stable businesses may opt out of the auction into a statutory Book Value Formula (e.g., 4x Revenue or 15x EBITDA) — certainty for manufacturers, market pricing for high-growth tech.",
      },
    ],
  },
  {
    slug: "liquidity-pump",
    pillar: "AST",
    status: "Drafting",
    title: "Engine B: The Liquidity Pump",
    tagline: "20% digital. 22% cash. The grey market priced out of existence.",
    summary:
      "A 20% Standard Digital Sales Tax funds daily operations, a 22% Cash Surcharge collapses the grey market through loss-aversion, and a 50% Housing Protection Surcharge keeps speculative capital out of American neighborhoods.",
    plain: {
      headline:
        "One simple sales tax, already built into the price tag. No forms, no filing, no April 15th.",
      body: "Instead of taxing your paycheck, the country collects when money is spent — and the tax is already included in the sticker price, so the price you see is the price you pay. A monthly rebate returns the tax on essentials like groceries and rent before you pay it, and a 50% surcharge on housing speculators keeps investors from buying up your neighborhood. The home you live in is exempt.",
    },
    icon: "zap",
    featured: false,
    problem: {
      title: "Consumption taxes leak — and punish the poor",
      body: "Plain sales taxes invite cash evasion, spawn grey markets, and hit low-income families hardest. And when equity is taxed, capital historically flees into residential real estate, turning neighborhoods into tax shelters.",
      points: [
        "High sales taxes traditionally drive transactions underground.",
        "Flat consumption taxes are regressive without an offset.",
        "Untaxed housing becomes the escape hatch for fleeing capital.",
      ],
    },
    cleanSlate: {
      title: "A behavioral defense suite, not a police state",
      body: "Engine B pairs the 20% digital rate with behavioral economics: tax-inclusive sticker pricing, a cash surcharge exploiting loss-aversion, currency reform, and the Citizen's Dividend flipping the regressivity argument on its head.",
      points: [
        "Standard Digital Rate: 20% (credit, debit, crypto, prepaid — the unbanked are protected).",
        "Cash Surcharge: 22% — avoiding a penalty motivates harder than earning a discount.",
        "Housing Protection Surcharge: 50% on transfers of non-primary residential real estate and raw investment land. Primary residences exempt.",
      ],
    },
    keyFacts: [
      { label: "Digital Rate", value: "20%", detail: "All digital payment rails" },
      { label: "Cash Rate", value: "22%", detail: "Loss-aversion surcharge" },
      { label: "Housing Surcharge", value: "50%", detail: "Non-primary residential & investment land" },
      { label: "Projected Revenue", value: "$3.8T/yr", detail: "On $19T personal consumption" },
    ],
    sections: [
      {
        heading: "Tax-inclusive pricing (the Nudge)",
        body: "Sticker prices must include the tax — a $100 item is listed at $120 on the shelf. This leverages salience: it reduces tax anger at the register and blurs the lines for black-market negotiation, making evasion less intuitive.",
      },
      {
        heading: "Currency reform",
        body: "The $50 and $100 bills are removed from circulation. Paying $10,000 for a grey-market renovation in $20 bills is physically cumbersome — friction is the enforcement.",
      },
      {
        heading: "The Piggyback Protocol",
        body: "States are offered a deal: abolish state income tax and ride a surcharge on the federal Sales Tax. Even at a combined 30%, middle-class effective rates fall below today's once Income Tax and FICA disappear.",
      },
    ],
  },
  {
    slug: "citizens-dividend",
    pillar: "AST",
    status: "Passed",
    title: "The Citizen's Dividend",
    tagline: "Your own money back. No American is taxed on the necessities of life.",
    summary:
      "A monthly rebate paid in advance to every household, sized to return the Standard Sales Tax on the necessities of life — food, shelter, energy. The same flat amount for everyone, no means-testing and no new bureaucracy: the tax on survival is simply refunded.",
    plain: {
      headline:
        "Nobody pays a dime of tax on the basics — the sales tax on necessities is rebated to you up front.",
      body: "A national sales tax should never tax the necessities of life. So before you spend anything, the same flat rebate lands in every household's account, sized to cover the tax on food, shelter, and energy. No applications, no income forms, no qualifying — just your own money, returned. You only ever pay tax on what you choose to spend beyond the basics.",
    },
    icon: "hand-coins",
    featured: false,
    problem: {
      title: "Consumption taxes are regressive by default",
      body: "The poor spend nearly 100% of income; the wealthy spend a fraction. An unmitigated 20% sales tax would fall hardest on those least able to bear it — a moral and political nonstarter.",
      points: [
        "Bottom-quintile households spend everything they earn.",
        "Necessities — food, shelter, energy — can't be deferred.",
        "Regressivity has killed every prior national sales-tax proposal.",
      ],
    },
    cleanSlate: {
      title: "Rebate the tax on the necessities of life",
      body: "The Dividend is a monthly rebate, paid in advance, sized to return the Sales Tax on the necessities of life. Because everyone gets the same flat amount, you keep your dignity and your privacy — there is no income form to file and no bureaucrat deciding who qualifies. You are taxed only on what you choose to spend beyond the basics.",
      points: [
        "The same flat monthly rebate to every household — no means-testing, no paperwork.",
        "Sized to cover the tax on the necessities of life: food, shelter, energy.",
        "You control your own tax bill: spend modestly and pay almost nothing; the biggest spenders pay the most.",
      ],
    },
    keyFacts: [
      { label: "Cadence", value: "Monthly", detail: "Paid in advance of consumption" },
      { label: "Coverage", value: "Every resident", detail: "Universal, no means-testing bureaucracy" },
      { label: "Sizing", value: "Poverty-line offset", detail: "Necessities are effectively tax-free" },
      { label: "Annual Outlay", value: "$1.0T", detail: "Funded within the $5.8T revenue envelope" },
    ],
    sections: [
      {
        heading: "Why this is fair to everyone",
        body: "Critics of a sales tax worry it hits working families hardest. Rebating the tax on necessities up front answers that completely: a family that spends carefully effectively pays nothing, while the tax rises only as spending climbs into luxuries. No one is punished for earning, saving, or getting ahead — you are taxed strictly on what you choose to consume.",
      },
    ],
  },
  // ====================== PILLAR 2: AHT ======================
  {
    slug: "bifurcation-model",
    pillar: "AHT",
    status: "Active Campaign",
    title: "The Bifurcation Model",
    tagline: "Maintenance is a utility. Specialty care is a market. Stop confusing the two.",
    summary:
      "Tier 1: a fixed $1,000/capita primary-care benefit delivered by private, independent family doctors with no copay. Tier 2: an Open Market for specialty care driven by mandatory all-in API pricing pushed daily to the AHT Oracle, with private insurance still driving every purchase.",
    plain: {
      headline:
        "A private family doctor with no paperwork — and honest, posted price tags on everything else.",
      body: "Health care splits into two simple halves. Everyday care — checkups, vaccines, kids' ear infections, blood pressure — goes to a private family doctor you choose, with no copay and no claim forms. The big stuff — surgery, specialists — stays in a competitive private market where insurance runs about 40% cheaper and every hospital must post real, binding prices you can compare like airline tickets.",
    },
    icon: "split",
    featured: true,
    problem: {
      title: "A category error at the heart of healthcare",
      body: "The current system treats a routine checkup and open-heart surgery as the same class of economic good. Funding routine care through insurance bureaucracy adds a massive administrative tax to small interactions; shielding patients from the cost of major procedures removes all pressure on providers to be efficient. The result is a 'Sick Care' system: providers profit when patients are ill, insurers profit by denying care.",
      points: [
        "Routine care routed through claims bureaucracy built for catastrophes.",
        "Zero price visibility: nobody can quote a knee replacement.",
        "Incentives inverted — sickness is the revenue model.",
      ],
    },
    cleanSlate: {
      title: "Two tiers, one cryptographic bridge",
      body: "Tier 1 (Everyday Care): every citizen chooses their own private family doctor, with no copay and no claim forms, funded at a fixed $1,000/capita via Risk-Adjusted Capitation + Health Delta Bonus — independent doctors are paid for results, not volume. Tier 2 (Open Market): all specialty and catastrophic care competes in a fully private, hyper-transparent market where every provider pushes binding all-in prices to the AHT Oracle daily, and private insurance keeps driving the purchasing decisions.",
      points: [
        "Tier 1: $1,000 per capita/year. Prevention, vaccination, chronic disease management — free at point of service.",
        "Health Delta Bonus: Bonus = (Metric t₁ − Metric t₀) × Complexity Factor. Sick patients become the most financially desirable in the system.",
        "Tier 2: mandatory all-in API pricing to the AHT Oracle; listed prices are legally binding smart contracts. Reference Price Cap: insurers pay the national median, breaking hospital monopolies.",
      ],
    },
    keyFacts: [
      { label: "Tier 1 Cost", value: "$1,000/capita", detail: "$340B total — Risk-Adjusted Capitation + Delta Bonus" },
      { label: "Tier 2 Voucher", value: "$5,000/yr", detail: "Risk-adjusted, for the bottom 40% of earners — $680B" },
      { label: "Oracle Pricing", value: "Binding", detail: "Invoices that don't match the Oracle price are auto-rejected" },
      { label: "National Savings", value: "$930B/yr", detail: "$2.15T status quo → $1.22T AHT liability" },
    ],
    sections: [
      {
        heading: "The user flow",
        body: "Patient feels ill → sees Gov-funded PCP (Tier 1), no cost. Resolution A: PCP treats the issue (flu, infection) — case closed, cost low. Resolution B: PCP identifies a complex issue (cancer, trauma) and issues a Referral Token. The patient enters the private Tier 2 market with insurance coverage, shopping providers by price and quality. Insurance bureaucracy triggers for only the ~10% of cases that need it.",
      },
      {
        heading: "The Solvency Voucher Program",
        body: "No separate 'poor hospital.' The bottom 40% of income earners (136 million citizens) receive a risk-adjusted $5,000/year voucher to purchase the exact same private Tier 2 insurance as the middle class. Equal market access, by purchasing power.",
      },
      {
        heading: "The AHT Oracle",
        body: "A lightweight public API. Every Tier 2 provider pushes their all-in price for every CPT code daily. Prices are legally binding: a hospital cannot list a surgery at $10,000 and bill $50,000 — the AHT billing system automatically rejects any invoice that doesn't match the Oracle price timestamped at booking.",
      },
      {
        heading: "Disciplining monopolies",
        body: "Insurers are mandated to pay only the National Median Price. If a rural monopoly charges double, the insurer issues a Medical Transport Voucher to fly the patient to a competitive center of excellence — the monopoly loses the sale entirely.",
      },
    ],
  },
  {
    slug: "cryptographic-defenses",
    pillar: "AHT",
    status: "Drafting",
    title: "Cryptographic Defenses",
    tagline: "Referral Tokens, post-quantum signatures, and a 5-meter Proof of Presence.",
    summary:
      "The Referral Token — a Dilithium-signed JWT verifiable credential — bridges Tier 1 and Tier 2. The physical AHT Smart Card hardware wallet carries it, and the Proof of Presence check makes ghost billing mathematically impossible.",
    plain: {
      headline:
        "One plastic card replaces the paperwork — and makes the most common kinds of fraud impossible.",
      body: "Your health records live with you, not in a giant government database waiting to be hacked. A card in your wallet carries your doctor's referrals, and a clinic can only bill for your visit if you and your card were actually in the room. No apps required — clinic staff are required by law to handle the digital side for anyone who prefers paper and people.",
    },
    icon: "lock",
    featured: true,
    problem: {
      title: "Fraud, faxes, and a honeypot in Washington",
      body: "Referrals today are paper and fax. Prior authorization takes days of phone calls. 'Ghost Billing' — clinics billing for patients who were never present — drains billions. And every proposal for a central federal health database creates a catastrophic single point of failure for privacy and cyber-warfare.",
      points: [
        "Ghost billing and duplicate claims are endemic to fee-for-service.",
        "Prior authorization delays care and burns administrative hours.",
        "Central health databases are prime targets for hostile state actors.",
      ],
    },
    cleanSlate: {
      title: "Data at the Edge, math as the auditor",
      body: "The AHT rejects a central medical database. Every citizen's records, prescriptions, and Referral Tokens live in an encrypted Data Pod on their own AHT Smart Card, phone secure enclave, or chosen private cloud. Authorization is cryptographic: the validity of the math is the guarantee of payment.",
      points: [
        "Referral Token: a JWT verifiable credential minted only by an authorized Tier 1 PCP, signed with a Dilithium post-quantum signature.",
        "AHT Smart Card: an ISO 7810 hardware wallet with EMV chip + high-density QR, storing identity keys and active tokens.",
        "Proof of Presence: redeeming a token requires simultaneous signatures from the patient's card and the provider's terminal, timestamped and geo-tagged within the same 5-meter radius.",
      ],
    },
    keyFacts: [
      { label: "Signature Scheme", value: "Dilithium", detail: "NIST FIPS 204 post-quantum signatures" },
      { label: "Key Encapsulation", value: "CRYSTALS-Kyber", detail: "NIST FIPS 203, mandatory for all EHR systems" },
      { label: "Anti-Fraud Radius", value: "5 meters", detail: "Proof of Presence geo-check kills ghost billing" },
      { label: "Double-Spend", value: "Nullifier Set", detail: "Redeemed token IDs marked spent on the AHT Ledger" },
    ],
    sections: [
      {
        heading: "Anatomy of a Referral Token",
        body: 'A cryptographically signed JSON Web Token: { "token_id": "8f9a2b3c-…", "issuer": "did:aht:pcp:dr_smith", "patient": "did:aht:citizen:joe_doe", "service_code": "CPT-27447", "signature": "[Dilithium-Quantum-Signed-Hash]", "expiration": "2025-12-31" }. Only a valid, government-authorized PCP can mint a token that authorizes private insurers to release funds — structurally preventing self-referral inflation.',
      },
      {
        heading: "The Handshake Protocol",
        body: "At the specialist's office: (1) the terminal challenges the patient's Smart Card; (2) the card presents the Referral Token; (3) the terminal validates the PCP's signature against the public key on the AHT Ledger; (4) authorization is instantaneous. No prior-authorization phone call exists — the mathematical validity of the token is the guarantee of payment.",
      },
      {
        heading: "Why post-quantum, today",
        body: "On a 5–10 year rollout timeline, RSA-2048 will be obsolete before the system matures. NIST FIPS 203 (CRYSTALS-Kyber key encapsulation) and FIPS 204 (Dilithium signatures) are mandatory from Day 1, ensuring a Referral Token issued today cannot be forged or decrypted by a hostile state actor in 2035.",
      },
      {
        heading: "Assisted Mode: the analog layer",
        body: "For patients like Martha who don't use apps, clinic staff are legally required to act as her Digital Proxy. They insert her card, read the Oracle's price comparison aloud ('Dr. X is cheaper, Dr. Y is closer'), and write the signed referral directly to her card's chip. Full system access with zero required tech literacy.",
      },
    ],
  },
  {
    slug: "health-delta-bonus",
    pillar: "AHT",
    status: "Drafting",
    title: "The Health Delta Bonus",
    tagline: "Doctors get paid when patients get healthier — not when they come back sicker.",
    summary:
      "Tier 1 physicians earn Risk-Adjusted Capitation plus a Delta Bonus computed from year-over-year biometric improvement. Sick patients become the most financially desirable assets in the system.",
    plain: {
      headline:
        "Your doctor earns a bonus when you get healthier — not when you come back sicker.",
      body: "Today, doctors get paid per visit, so the system quietly profits from sickness. Under this plan, family doctors are paid a flat amount for each patient plus a bonus tied to real improvement — like helping a patient bring their diabetes under control. Suddenly the sickest patients go from being avoided to being the ones doctors most want to help.",
    },
    icon: "heart-pulse",
    featured: false,
    problem: {
      title: "Fee-for-service rewards volume, not health",
      body: "The legacy model pays per visit and per procedure, incentivizing short, frequent visits and over-prescription. Worse, it produces 'Lemon Dropping': complex, chronically ill patients are financially toxic, so practices quietly avoid them.",
      points: [
        "Revenue scales with visits, not outcomes.",
        "Chronic disease management is a cost center, so it's neglected.",
        "The sickest patients struggle hardest to find a doctor.",
      ],
    },
    cleanSlate: {
      title: "Capitation + Delta: efficacy is the profit center",
      body: "Tier 1 pays a Risk-Adjusted Capitation fee per assigned patient, plus a Delta Bonus: Bonus = (Metric t₁ − Metric t₀) × Complexity Factor. The algorithm compares biometrics at the start and end of each year.",
      points: [
        "Healthy 25-year-old: standard capitation, negligible bonus (delta ≈ 0).",
        "Uncontrolled diabetic managed from A1C 9.0 → 7.0: a massive Delta payout.",
        "Lemon Dropping reverses — doctors compete to take on complex cases.",
      ],
    },
    keyFacts: [
      { label: "Base Payment", value: "Capitation", detail: "Risk-adjusted, per assigned patient" },
      { label: "Bonus Formula", value: "Δ × Complexity", detail: "(Metric t₁ − t₀) × Complexity Factor" },
      { label: "Budget", value: "$1,000/capita", detail: "Based on Direct Primary Care market rates" },
      { label: "Incentive Flip", value: "Sick = valuable", detail: "Reverses Lemon Dropping" },
    ],
    sections: [
      {
        heading: "Why capitation alone isn't enough",
        body: "Pure capitation invites under-treatment — collect the fee, minimize the visits. The Delta Bonus closes that hole: neglect shows up as deteriorating biometrics, which directly destroys the practice's bonus pool. Improvement is the only profitable strategy.",
      },
    ],
  },
  {
    slug: "solvency-voucher-program",
    pillar: "AHT",
    status: "Passed",
    title: "The Solvency Voucher Program",
    tagline: "No poor hospitals. The poor buy the same insurance as everyone else.",
    summary:
      "A risk-adjusted $5,000/year voucher for the bottom 40% of income earners to purchase private Tier 2 specialty insurance — 136 million citizens with full market access at $680B/year.",
    plain: {
      headline:
        "No separate 'poor people's clinics' — those who need help get money to buy the same insurance as everyone else.",
      body: "History shows that separate systems for the poor always become worse systems. So instead of building second-rate public hospitals, families in the bottom 40% of incomes get a $5,000-per-year voucher and shop for the exact same specialist insurance as everyone else. Same plans, same doctors, same waiting rooms.",
    },
    icon: "ticket",
    featured: false,
    problem: {
      title: "Two-tier systems build two qualities of care",
      body: "Every system that builds separate public facilities for the poor builds worse facilities for the poor. Medicaid's narrow networks already mean millions of 'covered' patients can't find a doctor who'll see them.",
      points: [
        "Separate facilities become underfunded facilities.",
        "Narrow networks make coverage theoretical.",
        "Sprawling eligibility bureaucracy consumes the budget it administers.",
      ],
    },
    cleanSlate: {
      title: "Cash purchasing power, identical market",
      body: "The government doesn't build a parallel system — it purchases private Tier 2 insurance for the bottom 40% of earners via risk-adjusted vouchers. The poor shop the same exchange, see the same specialists, and carry the same coverage as the middle class.",
      points: [
        "Beneficiaries: 136 million citizens (bottom 40% of income earners).",
        "Voucher: $5,000/policy/year, risk-adjusted — already 40% cheaper because Tier 2 plans no longer cover primary care.",
        "Total cost: $680 Billion — a fixed, predictable line item replacing open-ended Medicaid liability.",
      ],
    },
    keyFacts: [
      { label: "Voucher Value", value: "$5,000/yr", detail: "Risk-adjusted per policy" },
      { label: "Beneficiaries", value: "136M", detail: "Bottom 40% of income earners" },
      { label: "Total Cost", value: "$680B/yr", detail: "Fixed capitation, not open-ended liability" },
      { label: "Reinsurance Pool", value: "$200B", detail: "Federal backstop for black-swan medical events" },
    ],
    sections: [
      {
        heading: "Why vouchers beat facilities",
        body: "Purchasing power is the only subsidy that can't be segregated. A voucher-holder is revenue to every provider in the market — the same revenue as any other patient — so access equalizes automatically.",
      },
    ],
  },
];

export const STATUSES: ProposalStatus[] = ["Drafting", "Active Campaign", "Passed"];

// ---------------------------------------------------------------------------
// Plain-English Q&A — the approachable layer of the Plan page
// ---------------------------------------------------------------------------

export interface PlanFaq {
  /** The question a regular person would actually ask. */
  q: string;
  /** A short, jargon-free answer. */
  a: string;
  /** Optional second layer of detail, shown in the same expander. */
  more?: string;
  /** Optional pointer to the full blueprint for detail-lovers. */
  link?: { href: string; label: string };
}

export const PLAN_FAQS: Record<Pillar, PlanFaq[]> = {
  AST: [
    {
      q: "What happens to my paycheck?",
      a: "Income tax and payroll tax go away entirely — your take-home pay becomes your full salary. And if your employer was paying for your health insurance behind the scenes, that money is added to your wages by law.",
      more: "The average employer pays about $15,000 a year for family health coverage that workers never see. Under the plan, that becomes salary — an immediate raise. An employer who pockets it instead owes a 120% penalty, so it's mathematically cheaper to pay you than to cheat you.",
      link: { href: "/action", label: "See what your raise would be" },
    },
    {
      q: "If nobody pays income tax, how does the government pay for anything?",
      a: "Two ways. When very large companies grow, the country takes a 40% share of just the new growth — paid in stock, not cash. And a simple sales tax is built into the price of things you buy. Together they raise more than today's entire tax code.",
      more: "The growth share brings in about $2 trillion a year and the sales tax about $3.8 trillion — $5.8 trillion total, with every number published where anyone can check it.",
      link: { href: "/policy/sovereign-equity-fund", label: "How the growth share works" },
    },
    {
      q: "Is this a new tax on my house, savings, or 401(k)?",
      a: "No. Nothing you already own is taxed — not your home, not your retirement account, not your savings. The growth share only applies to fortunes above roughly $29 million and companies making over $50 million a year.",
      more: "Those triggers are tied to national statistics, so they can never quietly creep down to the middle class the way old tax brackets did. The housing surcharge targets speculators buying up neighborhoods — the home you live in is exempt.",
      link: { href: "/policy/autopilot-thresholds", label: "Read about the thresholds" },
    },
    {
      q: "A 20% sales tax sounds like a lot. Won't that hurt families?",
      a: "Before you spend a dollar, a monthly rebate lands in your account sized to return the tax on essentials — groceries, rent, utilities. Add zero tax on your paycheck, and most families come out well ahead. You're taxed only on what you choose to buy beyond the basics.",
      more: "Because the rebate refunds the tax on necessities up front, a family that spends carefully pays almost nothing, the middle class pays only on extras, and the biggest spenders pay the most. You decide your own tax bill at the cash register.",
      link: { href: "/policy/citizens-dividend", label: "How the dividend works" },
    },
    {
      q: "I already paid taxes on my savings. Do I get taxed again when I spend it?",
      a: "No. On day one, you register your savings and receive a credit worth 20% of it. The sales tax comes out of that credit — not your pocket — until your old money has stretched exactly as far as it used to.",
      link: { href: "/policy/legacy-savings-credit", label: "Read about the savings credit" },
    },
    {
      q: "What if I own a small business, or want to start one?",
      a: "You pay zero — no corporate tax, no capital gains, nothing — until you pass $50 million a year in revenue. Even then, you never owe cash: the country takes a small slice of new shares, and you keep full control.",
      more: "A founder can grow a company from $0 to $49 million in revenue without paying a dollar of tax — by design, to make America the best place on earth to start something.",
      link: { href: "/policy/sovereign-equity-fund", label: "How payment-in-stock works" },
    },
  ],
  AHT: [
    {
      q: "What actually changes for my family?",
      a: "You pick your own private family doctor, who handles everyday care — checkups, vaccines, kids' ear infections, blood pressure, diabetes — with no copay and no claim forms. For anything bigger, like surgery, you shop a competitive private market with prices posted up front. Your insurance keeps running the show; it just gets a lot cheaper.",
      link: { href: "/policy/bifurcation-model", label: "How the two halves work" },
    },
    {
      q: "Do I lose my current insurance?",
      a: "No — private insurance still drives the entire system. It simply stops paying for routine checkups, so premiums fall roughly 40% and it goes back to covering the big, rare, expensive events it was built for.",
      more: "Today your premiums quietly fund an army of paperwork for routine visits. Move that everyday layer to your own family doctor, and insurance does its real job — covering surgery, cancer, and trauma — in a competitive market where every price is posted and legally binding.",
      link: { href: "/policy/bifurcation-model", label: "Read the full blueprint" },
    },
    {
      q: "Will I finally know what things cost?",
      a: "Yes. Every hospital and specialist must publicly post real, all-in prices — and the posted price is legally binding. No more surprise bills. No more $80 aspirin.",
      more: "If a hospital posts a surgery at $10,000, it cannot bill $50,000 — the payment system automatically rejects any invoice that doesn't match the posted price. You can compare prices the way you compare flights.",
      link: { href: "/policy/bifurcation-model", label: "How binding prices work" },
    },
    {
      q: "What if I can't afford insurance for the big stuff?",
      a: "Families in the bottom 40% of incomes get a $5,000-a-year voucher to buy the exact same private insurance as everyone else. No separate clinics, no second-rate care.",
      link: { href: "/policy/solvency-voucher-program", label: "Read about the vouchers" },
    },
    {
      q: "What about my mom, who doesn't do smartphones?",
      a: "Everything runs through one plastic card — no apps required, ever. Clinic staff are legally required to help: they read the price comparisons out loud and handle the digital side for her.",
      link: { href: "/policy/cryptographic-defenses", label: "How the card works" },
    },
    {
      q: "Why would doctors do a better job under this plan?",
      a: "Because they get paid for results. Family doctors earn a bonus when their patients actually get healthier — so the sickest patients go from being avoided to being the ones doctors most want to help.",
      link: { href: "/policy/health-delta-bonus", label: "How the bonus is calculated" },
    },
  ],
};

// ---------------------------------------------------------------------------
// Personas — the Impact Explorer
// ---------------------------------------------------------------------------

export interface Persona {
  id: string;
  name: string;
  role: string;
  protocol: string;
  icon: string;
  accent: "emerald" | "cyan" | "amber";
  statusQuo: { title: string; body: string; stats: { label: string; value: string }[] };
  shift: { title: string; body: string; stats: { label: string; value: string }[] };
  punchline: string;
}

export const PERSONAS: Persona[] = [
  {
    id: "joe",
    name: "Joe the Worker",
    role: "Warehouse logistics lead",
    protocol: "The Compensation Preservation Protocol",
    icon: "hard-hat",
    accent: "emerald",
    statusQuo: {
      title: "Status Quo",
      body: "Joe earns a $50,000 salary while his employer pays $15,000 behind the scenes for a private health insurance premium he never sees. His true compensation load is $65,000 — but $15,000 of it is invisible, untouchable, and vanishes if he changes jobs.",
      stats: [
        { label: "Cash Salary", value: "$50,000" },
        { label: "Hidden Premium", value: "$15,000" },
        { label: "Total Comp Load", value: "$65,000" },
      ],
    },
    shift: {
      title: "The AST/AHT Shift",
      body: "Private premiums are abolished on Day 1. The Fair Labor Standards Act mandates that Joe's certified Total Comp baseline becomes his new minimum cash salary: $65,000. Joe gets an immediate cash raise; his employer's total outflow is net-neutral. Any employer retaining the savings faces a 120% Unjust Enrichment Tax clawback.",
      stats: [
        { label: "New Cash Salary", value: "$65,000" },
        { label: "Employer Net Change", value: "$0" },
        { label: "Clawback if Gamed", value: "120%" },
      ],
    },
    punchline: "An immediate $15,000 raise — and it's mathematically more expensive to steal it than to pay it.",
  },
  {
    id: "sarah",
    name: "Sarah the Startup Founder",
    role: "Founder & CEO, Sarah's Solar Co.",
    protocol: "The Golden Runway",
    icon: "rocket",
    accent: "cyan",
    statusQuo: {
      title: "Status Quo",
      body: "Sarah constantly balances cash flow, paying punitive payroll and corporate income taxes while trying to reinvest every dollar into R&D to compete globally. She is asset-rich and cash-poor — and the tax code only accepts cash.",
      stats: [
        { label: "Corporate + Payroll Tax", value: "Punitive" },
        { label: "R&D Budget", value: "Squeezed" },
        { label: "Liquidity Risk", value: "Constant" },
      ],
    },
    shift: {
      title: "The AST/AHT Shift",
      body: "Sarah pays 0% corporate tax, 0% capital gains, and 0% equity dilution until her company crosses the business scale threshold (Gross Revenue > $50M OR Operating Expenses > $40M). When she crosses it, she owes zero cash: her tax is a dilution event — Class B non-voting shares issued to the Trust — while she retains 100% operational control.",
      stats: [
        { label: "Tax Until $50M Rev", value: "0%" },
        { label: "Cash Owed at Trigger", value: "$0" },
        { label: "Voting Control Kept", value: "100%" },
      ],
    },
    punchline: "Grow from $0 to $49M in revenue paying zero taxes of any kind. Then pay in shares, never in cash.",
  },
  {
    id: "martha",
    name: "Martha the Retiree",
    role: "Retired schoolteacher, 74",
    protocol: "The Analog Hardware Layer & Legacy Protection",
    icon: "user-heart",
    accent: "amber",
    statusQuo: {
      title: "Status Quo",
      body: "Martha is terrified that a new consumption tax will double-tax the retirement savings she already paid income tax on over a 40-year career. And every 'modernization' she's lived through assumed she owns a smartphone. She doesn't.",
      stats: [
        { label: "Double-Tax Exposure", value: "Her life savings" },
        { label: "Smartphone Apps", value: "None" },
        { label: "Trust in 'Digital'", value: "Low" },
      ],
    },
    shift: {
      title: "The AST/AHT Shift",
      body: "On V-Day, Martha registers her post-tax savings and receives an immediate 20% digital Legacy Savings Credit that fully offsets the Sales Tax at checkout. For healthcare, she carries a physical high-density-QR AHT Smart Card hardware wallet. Her clinic's staff act as her Digital Proxy via Assisted Mode, writing cryptographically signed PCP Referral Tokens directly to her card's chip.",
      stats: [
        { label: "Legacy Savings Credit", value: "20%" },
        { label: "Hardware", value: "AHT Smart Card" },
        { label: "Apps Required", value: "Zero" },
      ],
    },
    punchline: "Her old money stays tax-free, and the entire cryptographic system hides behind one plastic card.",
  },
];

// ---------------------------------------------------------------------------
// Roadmap — the "Strangler Fig" transition
// ---------------------------------------------------------------------------

export interface RoadmapPhase {
  phase: number;
  name: string;
  years: string;
  goal: string;
  icon: string;
  accent: "emerald" | "cyan" | "violet";
  milestones: { title: string; detail: string }[];
}

export const ROADMAP: RoadmapPhase[] = [
  {
    phase: 1,
    name: "The Soft Launch",
    years: "Years 1–3",
    goal: "Infrastructure construction & beta testing",
    icon: "construction",
    accent: "emerald",
    milestones: [
      {
        title: "AHT Oracle goes live (read-only)",
        detail: "The pricing API launches in read-only mode; providers earn tax credits for uploading all-in pricing data.",
      },
      {
        title: "Post-Quantum mandate",
        detail: "NIST FIPS 203/204 standards (CRYSTALS-Kyber key encapsulation, Dilithium signatures) become mandatory for all Health Record systems — EHR vendors get 36 months or lose federal certification.",
      },
      {
        title: "Smart Card hardware rollout",
        detail: "AHT Smart Cards distribute to federal employees and Medicare recipients to beta-test chip reliability and Assisted Mode terminals.",
      },
      {
        title: "The Tax Shift begins",
        detail: "The Health Asset Tax funds future Tier 1, offset by simultaneous payroll tax reductions — net-neutral for the average worker.",
      },
    ],
  },
  {
    phase: 2,
    name: "The Bridge",
    years: "Years 4–6",
    goal: "Proving the model via targeted public option",
    icon: "bridge",
    accent: "cyan",
    milestones: [
      {
        title: "Targeted Tier 1 opening",
        detail: "Free Primary Care launches for minors (0–18) and pre-retirees (55–65), relieving families and older workers immediately.",
      },
      {
        title: "Premiums drop 40%",
        detail: "Private Tier 2 specialty plans hit the national exchange without primary-care coverage — premiums fall by approximately 40%.",
      },
      {
        title: "The Tipping Point",
        detail: "Healthy populations migrate to cheaper AHT plans; a one-time Solvency Backstop prevents chaotic legacy-insurer bankruptcies.",
      },
    ],
  },
  {
    phase: 3,
    name: "The Sunset",
    years: "Years 7–10",
    goal: "Full migration & legacy decommissioning",
    icon: "sunset",
    accent: "violet",
    milestones: [
      {
        title: "Universal Tier 1",
        detail: "Primary care expands to ages 19–54 — the entire population is on the AHT standard.",
      },
      {
        title: "Employer-insurance deduction repealed",
        detail: "The corporate tax deduction for legacy employer-based insurance ends, closing out the old model.",
      },
      {
        title: "$50B Administrative Dampening Fund",
        detail: "Redundant insurance administrators are bought out and retrained as Patient Advocates or Trust Auditors.",
      },
      {
        title: "Final decommission",
        detail: "The Legacy Claims Clearinghouse shuts down; the Smart Card and Oracle API become the sole legal settlement standards.",
      },
    ],
  },
];

// The American Shareholder Trust rollout — the tax & spending transition.
// Same Strangler Fig logic: the new funding system is built around the old
// tax code over ten years, so no paycheck, business, or program is shocked.
export const AST_ROADMAP: RoadmapPhase[] = [
  {
    phase: 1,
    name: "The Foundation",
    years: "Years 1–3",
    goal: "Build the rails — your paycheck doesn't change yet",
    icon: "landmark",
    accent: "emerald",
    milestones: [
      {
        title: "The Office of Trust Valuation (OTV) stands up",
        detail:
          "A lean market-monitor replaces the IRS audit machine. Instead of auditing your receipts, it values large companies by watching public markets — a fraction of the headcount and cost.",
      },
      {
        title: "The Autopilot Thresholds are locked in",
        detail:
          "Trigger levels (≈ $29M personal, $50M business) are written into law and indexed to national medians, so they can never quietly drift down onto working families the way old brackets did.",
      },
      {
        title: "Legacy Savings Credit registration opens",
        detail:
          "Americans register savings they've already paid tax on to lock in a 20% credit — a guarantee, before anything else changes, that old money is never taxed twice.",
      },
      {
        title: "The growth share begins on the mega-caps",
        detail:
          "Only the very largest public companies start paying the 40% share of new growth in non-voting stock. No cash leaves any business, and income and payroll taxes are untouched.",
      },
    ],
  },
  {
    phase: 2,
    name: "The Crossover",
    years: "Years 4–6",
    goal: "The sales tax phases in as the income tax phases out — dollar for dollar",
    icon: "zap",
    accent: "cyan",
    milestones: [
      {
        title: "The Standard Sales Tax goes live, in steps",
        detail:
          "Built into sticker prices and introduced gradually, while income-tax withholding is cut by the same amount at each step. Paychecks stay net-neutral on the way in, then turn net-positive.",
      },
      {
        title: "The Citizen's Rebate switches on",
        detail:
          "The monthly rebate on life's necessities begins the same day the sales tax does — so food, shelter, and energy are never taxed for anyone, from day one of the new tax.",
      },
      {
        title: "The growth share expands to all large firms",
        detail:
          "Every company over the $50M threshold joins the model. Small businesses still owe nothing, and founders keep 100% of their voting control — payment is in stock, never cash.",
      },
      {
        title: "States get the Piggyback offer",
        detail:
          "States that abolish their own income tax can ride a small surcharge on the federal sales tax — one collection system, one set of paperwork, lower combined rates for residents.",
      },
    ],
  },
  {
    phase: 3,
    name: "The Clean Slate",
    years: "Years 7–10",
    goal: "The income tax is gone for good — and the debt starts falling",
    icon: "shield-check",
    accent: "violet",
    milestones: [
      {
        title: "The income tax and payroll tax are repealed",
        detail:
          "Federal income tax and FICA come off the books entirely. Paychecks are 100% take-home nationwide, and April 15th stops existing for working Americans.",
      },
      {
        title: "The IRS audit apparatus is decommissioned",
        detail:
          "With nothing left to withhold or audit, the legacy collection machine is retired. The lightweight OTV becomes the nation's sole revenue authority.",
      },
      {
        title: "The Debt-Brake engages",
        detail:
          "The year-end surplus is pointed straight at the national debt, and the variable estate tax glides toward 0% as the debt is paid down — the first sustained paydown in a generation.",
      },
      {
        title: "The system runs on autopilot",
        detail:
          "Thresholds self-index to national prosperity. No politician can raise your taxes without first making the whole country wealthier — the tax shelter is everyone else's success.",
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// Impact tracker configuration (mockup live counters)
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// Fiscal sustainability — "Promises Kept" (revenue vs. expenditure breakdown)
// ---------------------------------------------------------------------------
//
// Every figure ties back to the published reconciliation:
//   Revenue $5,800B − Promises $3,500B − New Trust systems $2,220B = +$80B.
// The "Legacy" line ($3,500B) is broken out here into the specific promises
// that are funded in full, so no American can claim a benefit was cut.

export const FISCAL = {
  revenue: 5800, // $B/yr — AST Engine A + B
  surplus: 80, // $B/yr — first dollars toward paying down the debt
  /** Existing obligations funded 100% — nothing cut, nothing means-tested away. */
  promisesKept: [
    {
      label: "Social Security",
      amount: 1450,
      note: "Every check honored in full — not one benefit reduced.",
    },
    {
      label: "Defense & Veterans",
      amount: 950,
      note: "National security and the promises to those who served, fully funded.",
    },
    {
      label: "Interest on the Debt",
      amount: 650,
      note: "Paid on schedule — protecting America's credit and the dollar.",
    },
    {
      label: "Everything Else Government Does",
      amount: 450,
      note: "Roads, bridges, courts, borders — core services, uninterrupted.",
    },
  ],
  /** What the plan adds on top — funded inside the same revenue, no borrowing. */
  newSystems: [
    {
      label: "American Healthcare Trust",
      amount: 1220,
      note: "Private family doctors + private-market insurance vouchers.",
    },
    {
      label: "The Citizen's Rebate",
      amount: 1000,
      note: "The sales tax on life's necessities, returned to every household.",
    },
  ],
} as const;

export const IMPACT_TRACKER = {
  dividend: {
    // $1.0T/year distributed → dollars per second
    perSecond: 1_000_000_000_000 / (365 * 24 * 60 * 60),
    // mock starting point: ~2.4 years of program operation
    baseAmount: 2_400_000_000_000,
    label: "Total Sales Tax Rebated to Households",
    sublabel: "The tax on life's necessities, returned in advance — your own money back, no means-testing",
  },
  healthSavings: {
    statusQuo: 2.15, // $T
    optimized: 1.22, // $T
    reduction: 930, // $B
    label: "National Health Outlay",
    sublabel: "Permanent structural reduction in federal health liability",
  },
} as const;
