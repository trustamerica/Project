import { CheckCircle2 } from "lucide-react";
import { ROADMAP, type RoadmapPhase } from "@/lib/policy-data";
import { PolicyIcon } from "@/components/icon";
import { cn } from "@/lib/utils";

const ACCENTS = {
  emerald: {
    text: "text-green-800",
    icon: "text-green-700",
    border: "border-green-200",
    bg: "bg-green-100",
    node: "bg-green-700",
  },
  cyan: {
    text: "text-sky-800",
    icon: "text-sky-700",
    border: "border-sky-200",
    bg: "bg-sky-100",
    node: "bg-sky-700",
  },
  violet: {
    text: "text-amber-800",
    icon: "text-amber-700",
    border: "border-amber-200",
    bg: "bg-amber-100",
    node: "bg-amber-600",
  },
} as const;

export function RoadmapTimeline({
  phases = ROADMAP,
}: {
  phases?: RoadmapPhase[];
}) {
  return (
    <div>
      {/* Horizontal connector rail (desktop) */}
      <div className="relative hidden md:block">
        <div className="absolute left-0 right-0 top-5 h-0.5 bg-gradient-to-r from-green-600 via-sky-600 to-amber-500 opacity-30" />
        <div className="relative grid grid-cols-3 gap-6">
          {phases.map((phase) => {
            const a = ACCENTS[phase.accent];
            return (
              <div key={phase.phase} className="flex flex-col items-start">
                <span
                  className={cn(
                    "z-10 flex h-10 w-10 items-center justify-center rounded-full font-serif text-sm font-bold text-white",
                    a.node
                  )}
                >
                  {phase.phase}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-0 grid gap-6 md:mt-6 md:grid-cols-3">
        {phases.map((phase) => {
          const a = ACCENTS[phase.accent];
          return (
            <section
              key={phase.phase}
              className={cn("rounded-2xl border bg-white p-6 shadow-sm", a.border)}
            >
              <div className="flex items-center gap-3 md:hidden">
                <span
                  className={cn(
                    "flex h-9 w-9 items-center justify-center rounded-full font-serif text-sm font-bold text-white",
                    a.node
                  )}
                >
                  {phase.phase}
                </span>
                <span className={cn("text-xs font-bold uppercase tracking-[0.2em]", a.text)}>
                  {phase.years}
                </span>
              </div>

              <div className="mt-4 flex items-center gap-3 md:mt-0">
                <span className={cn("flex h-11 w-11 items-center justify-center rounded-xl", a.bg)}>
                  <PolicyIcon name={phase.icon} className={cn("h-5.5 w-5.5", a.icon)} />
                </span>
                <div>
                  <span
                    className={cn(
                      "hidden text-[11px] font-bold uppercase tracking-[0.2em] md:block",
                      a.text
                    )}
                  >
                    {phase.years}
                  </span>
                  <h2 className="text-xl font-bold tracking-tight text-stone-900">
                    {phase.name}
                  </h2>
                </div>
              </div>

              <p className="mt-3 text-sm font-semibold text-stone-500">{phase.goal}</p>

              <ul className="mt-6 space-y-4">
                {phase.milestones.map((m) => (
                  <li key={m.title} className="flex gap-3">
                    <CheckCircle2 className={cn("mt-0.5 h-4 w-4 shrink-0", a.icon)} />
                    <div>
                      <p className="text-sm font-bold text-stone-800">{m.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-stone-500">
                        {m.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
