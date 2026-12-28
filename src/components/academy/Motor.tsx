/**
 * The question, drawn: an 18 kg motor on a hook. The arrow under it is the
 * pull; it grows to its full length, with its value, once the question is
 * answered (academy.css, `.ask[data-ok]`). Decorative: the words beside it
 * say the same. Made on the server, so it costs no script.
 */
const C = (n: number) => `var(--color-ink-${n})`;

export function Motor() {
  const fins = Array.from({ length: 9 }, (_, i) => 262 + i * 12.5);
  return (
    <div className="motor relative isolate overflow-hidden rounded-3xl bg-surface">
      <div aria-hidden="true" className="atmosphere atmosphere-strong" />
      <svg viewBox="0 0 430 540" aria-hidden="true" className="relative block h-auto w-full">
        <defs>
          <linearGradient id="motor-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={C(300)} />
            <stop offset=".45" stopColor={C(400)} />
            <stop offset="1" stopColor={C(500)} />
          </linearGradient>
          <linearGradient id="motor-end" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={C(400)} />
            <stop offset=".5" stopColor={C(600)} />
            <stop offset="1" stopColor={C(700)} />
          </linearGradient>
          <linearGradient id="motor-shaft" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={C(50)} />
            <stop offset=".5" stopColor={C(300)} />
            <stop offset="1" stopColor={C(500)} />
          </linearGradient>
        </defs>
        {/* The beam it hangs from. */}
        <path d="M0 0h430v44H0z" fill={C(900)} />
        <path d="M0 14h430v18H0z" fill={C(700)} />
        <path d="M196 44h38v13a8 8 0 0 1-8 8h-22a8 8 0 0 1-8-8z" fill={C(700)} />
        <g className="sway">
          <path d="M215 64v26" stroke={C(800)} strokeWidth="9" />
          <path
            d="M215 88c18 5 25 18 20 32-5 13-22 18-34 9-5-4-7-9-7-14"
            fill="none"
            stroke={C(800)}
            strokeWidth="10"
            strokeLinecap="round"
          />
          {/* The chain. */}
          <rect x="207" y="128" width="16" height="30" rx="8" fill="none" stroke={C(400)} strokeWidth="5.5" />
          <path d="M215 157v22" stroke={C(500)} strokeWidth="7" strokeLinecap="round" />
          <rect x="207" y="176" width="16" height="30" rx="8" fill="none" stroke={C(400)} strokeWidth="5.5" />
          <circle cx="215" cy="219" r="14" fill="none" stroke={C(700)} strokeWidth="8" />
          <path d="M203 234h24v16h-24z" fill={C(700)} />
          {/* The motor: shaft, end shields, finned body, feet, terminal box, plate. */}
          <path d="M52 297h40v26H52z" fill="url(#motor-shaft)" />
          <path d="M58 303h26v5H58z" fill={C(500)} />
          <path d="M112 246H98c-10 8-16 32-16 64s6 56 16 64h14z" fill="url(#motor-end)" />
          <path d="M328 244h26c14 0 22 28 22 66s-8 66-22 66h-26z" fill="url(#motor-end)" />
          {[264, 280, 296, 312, 328, 344, 358].map((y) => (
            <path key={y} d={`M344 ${y}h24`} stroke={C(800)} strokeWidth="4" strokeLinecap="round" />
          ))}
          <rect x="108" y="248" width="224" height="124" rx="7" fill="url(#motor-body)" />
          {fins.map((y) => (
            <g key={y}>
              <path d={`M112 ${y}h216`} stroke={C(500)} strokeWidth="3.4" />
              <path d={`M112 ${y + 3.4}h216`} stroke={C(200)} strokeWidth="1.6" />
            </g>
          ))}
          <path d="M132 372h46v14h-52zM252 372h46l6 14h-52z" fill={C(700)} />
          <rect x="248" y="222" width="62" height="34" rx="5" fill={C(600)} />
          <rect x="248" y="222" width="62" height="7" rx="3.5" fill={C(400)} />
          <rect x="160" y="284" width="110" height="52" rx="7" fill="var(--color-background)" />
          <text x="215" y="320" textAnchor="middle" fontSize="29" fontWeight="780" fill={C(900)}>
            18 kg
          </text>
        </g>
        <path className="pull" d="M208 398h14v80h20l-27 38-27-38h20z" fill={C(900)} />
        <g fontSize="34" fontWeight="800" fill={C(900)}>
          <text className="unknown" x="256" y="470">
            ? N
          </text>
          <text className="known" x="256" y="470">
            177 N
          </text>
        </g>
      </svg>
    </div>
  );
}
