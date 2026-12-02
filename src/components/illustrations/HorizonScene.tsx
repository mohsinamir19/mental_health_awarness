/**
 * Original line illustration: layered horizon, a low sun and a young sprig.
 * Decorative (aria-hidden). Uses currentColor for strokes; set a text-teal class on the parent.
 */
export function HorizonScene({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 560 520"
      role="presentation"
      aria-hidden="true"
      focusable="false"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* sun: the one apricot fill */}
      <circle cx="368" cy="196" r="64" fill="#E9A66B" stroke="none" />
      <circle cx="368" cy="196" r="84" strokeOpacity="0.35" />
      <circle cx="368" cy="196" r="104" strokeOpacity="0.18" />
      {/* ridge lines, back to front */}
      <path d="M0 292 C70 262 120 270 180 286 S300 306 360 280 S480 246 560 270" strokeOpacity="0.45" />
      <path d="M0 330 C80 300 150 318 220 332 S350 350 420 322 S510 296 560 310" strokeOpacity="0.6" />
      <path d="M0 372 C90 350 170 366 250 382 S400 396 470 366 S530 350 560 356" strokeOpacity="0.8" />
      <path d="M0 418 C100 400 190 414 280 430 S440 440 560 410" />
      {/* strata hatching on the nearest ground */}
      <path d="M0 454 C120 440 240 456 340 466 S500 460 560 448" strokeOpacity="0.55" />
      <path d="M0 488 C130 476 250 490 350 498 S500 494 560 484" strokeOpacity="0.35" />
      {/* sprig */}
      <g className="settle">
        <path d="M150 420 C148 360 152 310 168 262" />
        <path d="M152 380 C128 372 112 354 108 332 C132 336 148 352 152 380 Z" />
        <path d="M156 346 C180 340 196 322 200 300 C176 304 160 320 156 346 Z" />
        <path d="M162 300 C146 292 136 276 136 258 C154 262 164 278 162 300 Z" />
        <path d="M168 262 C170 244 180 232 194 226 C196 244 188 256 168 262 Z" />
      </g>
      {/* small birds-free sky marks: gentle dashes */}
      <path d="M70 120 h54 M92 142 h38 M430 92 h48" strokeOpacity="0.3" />
    </svg>
  );
}
