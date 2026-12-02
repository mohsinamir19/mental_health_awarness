/**
 * Topographic contour pattern (concentric, off-centre rings). Pure SVG, scales to any box.
 * Use as a quiet background texture; position absolutely and keep opacity low.
 */
export function ContourPattern({ className = "" }: { className?: string }) {
  const rings = Array.from({ length: 11 }, (_, i) => i);
  return (
    <svg
      viewBox="0 0 600 400"
      preserveAspectRatio="xMidYMid slice"
      role="presentation"
      aria-hidden="true"
      focusable="false"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
    >
      {rings.map((i) => (
        <ellipse key={i} cx={380 + i * 3} cy={210 - i * 2} rx={40 + i * 34} ry={26 + i * 22} transform={`rotate(${-12 + i * 1.2} 380 210)`} />
      ))}
    </svg>
  );
}
