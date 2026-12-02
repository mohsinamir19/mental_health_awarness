/** Small botanical line mark for dividers and section corners. Decorative. */
export function Sprig({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 96"
      role="presentation"
      aria-hidden="true"
      focusable="false"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M32 92 C30 66 32 40 34 10" />
      <path d="M32 72 C16 68 8 56 8 44 C22 46 32 56 32 72 Z" />
      <path d="M33 52 C48 48 56 36 56 24 C42 26 33 36 33 52 Z" />
      <path d="M34 30 C24 26 20 18 20 10 C30 12 35 20 34 30 Z" />
    </svg>
  );
}
