import { cn } from "@/lib/utils";
import type { Pillar, ProposalStatus } from "@/lib/policy-data";

const STATUS_STYLES: Record<ProposalStatus, string> = {
  Drafting: "bg-slate-100 text-slate-600 border-slate-300",
  "Active Campaign": "bg-amber-100 text-amber-800 border-amber-300",
  Passed: "bg-blue-100 text-blue-900 border-blue-300",
};

const PILLAR_STYLES: Record<Pillar, string> = {
  AST: "bg-blue-100 text-blue-900 border-blue-300",
  AHT: "bg-red-100 text-red-800 border-red-300",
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
