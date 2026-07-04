/**
 * The Healthcare Trust in one picture: two doors.
 * Door 1 — everyday care with your family doctor, free.
 * Door 2 — the big stuff, with honest price tags you can compare.
 */
export function TwoDoorsVisual({ className }: { className?: string }) {
  return (
    <div className={className}>
      <svg
        viewBox="0 0 440 232"
        role="img"
        aria-label="Two doors: one for everyday care with your own private family doctor, one for major care with clearly posted prices."
        className="h-auto w-full"
      >
        {/* Door 1 — family doctor */}
        <path
          d="M45,122 a72,72 0 0 1 144 0 V218 H45 Z"
          fill="#d8e6f7"
          stroke="#1c5cab"
          strokeWidth="3"
        />
        {/* medical cross */}
        <rect x="105" y="78" width="24" height="62" rx="5" fill="#1c5cab" />
        <rect x="86" y="97" width="62" height="24" rx="5" fill="#1c5cab" />
        {/* $0 pill */}
        <rect x="87" y="162" width="60" height="30" rx="15" fill="#ffffff" stroke="#1c5cab" strokeWidth="2.5" />
        <text x="117" y="183" textAnchor="middle" className="fill-blue-900 font-sans text-[17px] font-bold">
          $0
        </text>
        {/* knob */}
        <circle cx="174" cy="172" r="4.5" fill="#104281" />

        {/* Door 2 — specialists with posted prices */}
        <path
          d="M251,122 a72,72 0 0 1 144 0 V218 H251 Z"
          fill="#f4e1e1"
          stroke="#a34543"
          strokeWidth="3"
        />
        {/* price tag — the better deal */}
        <rect x="276" y="92" width="98" height="32" rx="8" fill="#ffffff" stroke="#a34543" strokeWidth="2.5" />
        <text x="318" y="113" textAnchor="middle" className="fill-red-800 font-sans text-[14px] font-bold">
          $9,800
        </text>
        <circle cx="362" cy="108" r="8" fill="#104281" />
        <path d="M358,108 l3,3 l5,-6" stroke="#ffffff" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        {/* price tag — the pricier option */}
        <rect x="286" y="138" width="86" height="30" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
        <text x="329" y="158" textAnchor="middle" className="fill-slate-400 font-sans text-[13px] font-semibold">
          $12,500
        </text>
        {/* compare hint */}
        <text x="323" y="196" textAnchor="middle" className="fill-[#8c3a39] font-sans text-[11px] font-semibold">
          real prices, posted publicly
        </text>
        {/* knob */}
        <circle cx="266" cy="172" r="4.5" fill="#8c3a39" />
      </svg>

      <div className="mt-3 grid grid-cols-2 gap-4 text-center">
        <div>
          <p className="text-sm font-bold text-blue-950">Everyday care</p>
          <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
            A private family doctor you choose. No copay, no paperwork.
          </p>
        </div>
        <div>
          <p className="text-sm font-bold text-red-900">The big stuff</p>
          <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
            Specialists &amp; hospitals — compare honest prices like airline tickets.
          </p>
        </div>
      </div>
    </div>
  );
}
