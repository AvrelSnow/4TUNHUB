import { cn } from "@/lib/cn";

/** The amber label in the corner of a video's picture: how long it is, or how many. */
export function Length({ small = false, children }: { small?: boolean; children: React.ReactNode }) {
  return (
    <span
      className={cn(
        "absolute rounded-full bg-primary font-semibold text-primary-foreground tabular-nums",
        small ? "right-1.5 bottom-1.5 px-2 py-0.5 text-3xs" : "right-3 bottom-3 px-3 py-1 text-2xs",
      )}
    >
      {children}
    </span>
  );
}
