import type { Affiliation } from "@/lib/trust";
import { cn } from "@/lib/cn";

/** One organisation's logo on a white chip, linked to its own site. */
export function LogoChip({ name, logo, href, wide = false }: Affiliation & { wide?: boolean }) {
  // No logo without its owner's permission: the name, then.
  // eslint-disable-next-line @next/next/no-img-element
  const art = logo ? <img src={logo} alt={name} loading="lazy" /> : name;
  const cls = cn("chip-logo lift", logo ? wide && "chip-logo-wide" : "chip-name");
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
