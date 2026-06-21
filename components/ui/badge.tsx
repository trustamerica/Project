import { cn } from "@/lib/utils";
import type { Pillar, ProposalStatus } from "@/lib/policy-data";

const STATUS_STYLES: Record<ProposalStatus, string> = {
  Drafting: "bg-stone-100 text-stone-600 border-stone-300",
  "Active Campaign": "bg-amber-100 text-amber-800 border-amber-300",
  Passed: "bg-green-100 text-green-800 border-green-300",
};

const PILLAR_STYLES: Record<Pillar, string> = {
  AST: "bg-green-100 text-green-800 border-green-300",
  AHT: "bg-sky-100 text-sky-800 border-sky-300",
};

export function StatusBadge({ status }: { status: ProposalStatus }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold",
        STATUS_STYLES[status]
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}

export function PillarBadge({ pillar }: { pillar: Pillar }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-bold tracking-wide",
        PILLAR_STYLES[pillar]
      )}
    >
      {pillar}
    </span>
  );
}
