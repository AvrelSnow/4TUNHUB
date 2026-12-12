import { cn } from "@/lib/cn";

/**
 * Card — the surface primitive. Every pillar tile, course and resource is
 * built on it, so the ecosystem stays coherent as it grows.
 *
 * It separates from the page by tone, not by border or shadow: `surface`
 * on a white section, `raised` on a grey one. Interactive cards lift a
 * little on hover; the still box around them is what reads the pointer.
 */
type Tone = "surface" | "raised" | "outline";

const tones: Record<Tone, string> = {
  surface: "bg-surface",
  raised: "bg-surface-2 shadow-e1",
  outline: "border border-border bg-transparent",
};

export function Card({
  className,
  tone = "surface",
  interactive = false,
  children,
}: {
  className?: string;
  tone?: Tone;
  interactive?: boolean;
  children: React.ReactNode;
}) {
  const card = (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl p-7 sm:p-8",
        tones[tone],
        interactive && "lift [--lift:4px]",
        className,
      )}
    >
      {children}
    </div>
  );
  return interactive ? <div className="lift-zone h-full">{card}</div> : card;
}
