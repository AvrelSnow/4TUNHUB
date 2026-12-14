import type { Affiliation } from "@/lib/trust";
import { cn } from "@/lib/cn";

/** One organisation's logo on a white chip, linked to its own site. */
export function LogoChip({ name, logo, href, wide = false }: Affiliation & { wide?: boolean }) {
  if (!logo) return null;
  // eslint-disable-next-line @next/next/no-img-element
  const art = <img src={logo} alt={name} loading="lazy" />;
  const cls = cn("chip-logo lift", wide && "chip-logo-wide");
  return (
    <span className="lift-zone inline-block">
      {href ? (
        <a href={href} target="_blank" rel="noopener noreferrer" title={name} className={cls}>
          {art}
        </a>
      ) : (
        <span title={name} className={cls}>
          {art}
        </span>
      )}
    </span>
  );
}
