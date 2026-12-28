import { cn } from "@/lib/cn";
import { Keep } from "@/components/ui/Keep";

/**
 * One subject of a long list: its name stays beside its lines while they
 * scroll. `chips`: the page keeps a row of subjects under the header, so
 * everything stops lower.
 */
export function Group({
  id,
  title,
  body,
  note,
  chips = false,
  children,
}: {
  id: string;
  title: string;
  body: string;
  note?: string;
  chips?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn(
        "grid gap-x-14 gap-y-6 border-t-2 border-foreground py-10 sm:py-14 lg:grid-cols-[minmax(0,17rem)_minmax(0,1fr)]",
        chips ? "scroll-mt-34" : "scroll-mt-20",
      )}
    >
      <div>
        <div className={cn("lg:sticky", chips ? "lg:top-40" : "lg:top-28")}>
          <h2 className="text-3xl leading-tight font-bold tracking-tight text-foreground">
            <Keep>{title}</Keep>
          </h2>
          <p className="mt-2.5 text-muted">{body}</p>
          {note && <p className="mt-3 font-semibold text-foreground">{note}</p>}
        </div>
      </div>
      <div>{children}</div>
    </section>
  );
}
