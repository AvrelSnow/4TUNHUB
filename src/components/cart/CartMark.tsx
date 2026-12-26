/** The cart, drawn on the same grid as the other line icons. */
export function CartMark({ className, strokeWidth = 1.6 }: { className: string; strokeWidth?: number }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 3h2.2l2 9.2h8.6L16.8 6H5" />
      <circle cx="7.4" cy="15.8" r="1.2" />
      <circle cx="13.6" cy="15.8" r="1.2" />
    </svg>
  );
}
