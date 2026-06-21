import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Styled native <details> — the "dig deeper" building block.
 * Zero JS, works everywhere, keyboard accessible for free.
 */
export function Disclosure({
  title,
  children,
  defaultOpen = false,
  className,
}: {
  title: React.ReactNode;
  children: React.ReactNode;
  defaultOpen?: boolean;
  className?: string;
}) {
  return (
    <details
      open={defaultOpen}
      className={cn(
        "group rounded-xl border border-stone-200 bg-white shadow-sm transition-colors open:border-stone-300 open:shadow",
        className
      )}
    >
      <summary className="flex cursor-pointer list-none select-none items-center justify-between gap-4 px-5 py-4 font-semibold text-stone-800 hover:text-stone-950 [&::-webkit-details-marker]:hidden">
        <span className="text-sm sm:text-[15px]">{title}</span>
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-stone-100 transition-colors group-open:bg-green-100">
          <ChevronDown className="h-4 w-4 text-stone-500 transition-transform duration-200 group-open:rotate-180 group-open:text-green-800" />
        </span>
      </summary>
      <div className="border-t border-stone-100 px-5 pb-5 pt-4 text-sm leading-relaxed text-stone-600">
        {children}
      </div>
    </details>
  );
}
