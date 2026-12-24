/**
 * The same view of a machine with its parts apart, laid over the closed one
 * and shown while the pointer is on the `.machine` around it (globals.css).
 * Decoration: the picture under it carries the name.
 */
export function MachinePeek({ src }: { src?: string }) {
  if (!src) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src.replace(/\.webp$/, "-sm.webp")} alt="" loading="lazy" decoding="async" className="machine-open machine-peek melt" />
  );
}
