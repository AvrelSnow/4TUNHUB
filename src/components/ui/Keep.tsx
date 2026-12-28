/** Keeps "LS-DYNA" and "tire-t-il" on one line: a hyphen lets a browser cut them. */
export function Keep({ children }: { children: string }) {
  return children.split(/(\S+-\S+)/).map((part, i) =>
    i % 2 ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );
}
