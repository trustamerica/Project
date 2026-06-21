/**
 * The Shareholder Trust in one picture: a company growing over three years.
 * What you already own is never touched — the country only shares in the
 * NEW growth each year, and only takes 40% of that slice.
 */
export function GrowthShareVisual({ className }: { className?: string }) {
  // Each bar: [whatYouOwn, yourShareOfGrowth (60%), countryShare (40%)]
  const bars: { year: string; base: number; owner: number; trust: number }[] = [
    { year: "Year 1", base: 70, owner: 12, trust: 8 },
    { year: "Year 2", base: 90, owner: 22, trust: 14 },
    { year: "Year 3", base: 126, owner: 26, trust: 18 },
  ];
  const baselineY = 210;
  const barWidth = 88;
  const xs = [38, 172, 306];

  return (
    <div className={className}>
      <svg
        viewBox="0 0 432 246"
        role="img"
        aria-label="Bar chart showing a company's value growing over three years. The existing value is never taxed; each year's new growth is split 60% to the owners and 40% to the national fund."
        className="h-auto w-full"
      >
        {/* baseline */}
        <line x1="16" y1={baselineY} x2="416" y2={baselineY} stroke="#d6d3d1" strokeWidth="2" />

        {bars.map((b, i) => {
          const x = xs[i];
          const baseY = baselineY - b.base;
          const ownerY = baseY - b.owner;
          const trustY = ownerY - b.trust;
          return (
            <g key={b.year}>
              {/* what you already own — never touched */}
              <rect x={x} y={baseY} width={barWidth} height={b.base} fill="#bbf7d0" />
              {/* your 60% of new growth */}
              <rect x={x} y={ownerY} width={barWidth} height={b.owner} fill="#4ade80" />
              {/* the country's 40% of new growth */}
              <path
                d={`M${x},${ownerY} V${trustY + 8} a8,8 0 0 1 8,-8 H${x + barWidth - 8} a8,8 0 0 1 8,8 V${ownerY} Z`}
                fill="#166534"
              />
              <text
                x={x + barWidth / 2}
                y={baselineY + 22}
                textAnchor="middle"
                className="fill-stone-500 font-sans text-[13px] font-semibold"
              >
                {b.year}
              </text>
            </g>
          );
        })}

        {/* callout pointing at the Year 3 country share */}
        <text x="16" y="30" textAnchor="start" className="fill-green-900 font-sans text-[12px] font-bold">
          The country&rsquo;s share:
        </text>
        <text x="16" y="46" textAnchor="start" className="fill-stone-500 font-sans text-[11px]">
          40% of new growth only,
        </text>
        <text x="16" y="60" textAnchor="start" className="fill-stone-500 font-sans text-[11px]">
          paid in stock — never cash
        </text>
        <line
          x1="160"
          y1="52"
          x2={xs[2] + barWidth / 2 - 6}
          y2={baselineY - bars[2].base - bars[2].owner - bars[2].trust / 2}
          stroke="#16a34a"
          strokeWidth="1.5"
          strokeDasharray="3 3"
        />
      </svg>

      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-stone-600">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-sm bg-[#bbf7d0]" /> What you already own — never touched
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-sm bg-[#4ade80]" /> Your 60% of new growth
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-sm bg-[#166534]" /> The country&rsquo;s 40%
        </span>
      </div>
    </div>
  );
}
