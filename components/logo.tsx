/**
 * Trust America brand mark.
 *
 * A growth arrow rising from a firm baseline — the project's whole thesis in
 * one glyph: prosperity on a sustainable upward path, built on a solid
 * foundation (paychecks kept, the debt falling, every promise honored).
 *
 * Drawn with `currentColor`, so it inherits text color exactly like a lucide
 * icon — drop it into the green badge with `text-cream` and it just works.
 */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      role="img"
      aria-label="Trust America"
    >
      {/* The foundation — solid ground the climb is built on */}
      <path
        d="M3.5 19.25 H20.5"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        opacity="0.5"
      />
      {/* The ascent — shared growth rising up and to the right */}
      <path
        d="M4.5 15.5 L9.75 10.25 L13 13 L19 7"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* The arrowhead — the upward direction, made explicit */}
      <path
        d="M14.5 7 H19 V11.5"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
