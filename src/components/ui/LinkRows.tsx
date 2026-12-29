import { Link } from "@/components/ui/Link";
import { Chevron } from "./ArrowLink";

/** A short list of ways on: a name, a few words, and the whole row is the link. */
export function LinkRows({ rows }: { rows: { title: string; body: string; href: string }[] }) {
  const row =
    "group -mx-3 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-1 rounded-xl px-3 py-6 transition-colors hover:bg-foreground/5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto]";
  return (
    <ul className="mt-8 border-t border-border">
      {rows.map(({ title, body, href }) => {
        const external = href.startsWith("http");
        const inside = (
          <>
            <span className="text-headline text-foreground">{title}</span>
            <span className="text-muted max-sm:row-start-2">{body}</span>
            <Chevron external={external} />
          </>
        );
        return (
          <li key={title} className="border-b border-border">
            {external ? (
              <a href={href} target="_blank" rel="noopener noreferrer" className={row}>{inside}</a>
            ) : (
              <Link href={href} className={row}>{inside}</Link>
            )}
          </li>
        );
      })}
    </ul>
  );
}
