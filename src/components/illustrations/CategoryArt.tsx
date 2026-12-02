import type { ReactNode } from "react";
import { HorizonScene } from "./HorizonScene";

/**
 * Small original line scenes, one per content category, for article cards without a photo.
 * Decorative. Strokes use currentColor, the single apricot fill marks the focal point.
 */
const APRICOT = "#E9A66B";

function Frame({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 640 400"
      preserveAspectRatio="xMidYMid slice"
      role="presentation"
      aria-hidden="true"
      focusable="false"
      className="absolute inset-0 h-full w-full"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

const scenes: Record<string, () => ReactNode> = {
  // a low sun over ridges
  "mental-health-basics": () => (
    <Frame>
      <circle cx="430" cy="150" r="46" fill={APRICOT} stroke="none" />
      <circle cx="430" cy="150" r="66" strokeOpacity="0.3" />
      <path d="M0 250 C100 220 200 240 300 256 S500 270 640 232" strokeOpacity="0.5" />
      <path d="M0 296 C120 270 240 292 360 308 S540 314 640 288" strokeOpacity="0.75" />
      <path d="M0 346 C160 326 300 344 440 354 S580 350 640 338" />
    </Frame>
  ),
  // a year as a ring of ticks with one marked season
  "awareness-months": () => (
    <Frame>
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
        const x = 320 + Math.cos(a) * 120;
        const y = 200 + Math.sin(a) * 120;
        return i === 4 ? (
          <circle key={i} cx={x} cy={y} r="16" fill={APRICOT} stroke="none" />
        ) : (
          <circle key={i} cx={x} cy={y} r="7" />
        );
      })}
      <circle cx="320" cy="200" r="78" strokeOpacity="0.3" />
      <circle cx="320" cy="200" r="150" strokeOpacity="0.15" />
    </Frame>
  ),
  // overlapping translucent forms, calm rather than clinical
  "mental-health-conditions": () => (
    <Frame>
      <circle cx="270" cy="200" r="100" strokeOpacity="0.55" />
      <circle cx="370" cy="200" r="100" strokeOpacity="0.8" />
      <path d="M320 117 C348 150 348 250 320 283 C292 250 292 150 320 117 Z" fill={APRICOT} fillOpacity="0.85" stroke="none" />
      <path d="M60 330 h520" strokeOpacity="0.25" />
    </Frame>
  ),
  // two sprigs leaning toward each other
  "support-and-awareness": () => (
    <Frame>
      <path d="M250 340 C240 280 250 220 290 160" />
      <path d="M390 340 C400 280 390 220 350 160" />
      <path d="M262 270 C230 262 214 240 212 216 C244 220 262 242 262 270 Z" />
      <path d="M378 270 C410 262 426 240 428 216 C396 220 378 242 378 270 Z" />
      <path d="M278 210 C250 200 240 180 242 160 C268 164 280 184 278 210 Z" />
      <path d="M362 210 C390 200 400 180 398 160 C372 164 360 184 362 210 Z" />
      <circle cx="320" cy="130" r="22" fill={APRICOT} stroke="none" />
      <path d="M120 340 C240 328 400 328 520 340" strokeOpacity="0.5" />
    </Frame>
  ),
  // a row of different heights: many people, one ground line
  "mental-health-by-audience": () => (
    <Frame>
      {[
        [150, 70],
        [230, 110],
        [320, 140],
        [410, 100],
        [490, 60],
      ].map(([x, h], i) => (
        <g key={x}>
          <circle cx={x} cy={300 - h - 22} r="16" fill={i === 2 ? APRICOT : "none"} stroke={i === 2 ? "none" : "currentColor"} />
          <path d={`M${x - 24} 300 C${x - 24} ${300 - h * 0.6} ${x + 24} ${300 - h * 0.6} ${x + 24} 300`} />
        </g>
      ))}
      <path d="M90 300 h460" />
      <path d="M130 332 h380" strokeOpacity="0.35" />
    </Frame>
  ),
  // stacked pages and a bookmark
  "mental-health-resources": () => (
    <Frame>
      <rect x="220" y="90" width="200" height="240" rx="10" strokeOpacity="0.4" transform="rotate(-6 320 210)" />
      <rect x="220" y="90" width="200" height="240" rx="10" strokeOpacity="0.7" transform="rotate(3 320 210)" />
      <rect x="220" y="90" width="200" height="240" rx="10" />
      <path d="M252 150 h120 M252 182 h136 M252 214 h96 M252 246 h120" strokeOpacity="0.55" />
      <path d="M380 90 v52 l16 -12 l16 12 v-52 Z" fill={APRICOT} stroke="none" />
    </Frame>
  ),
  // concentric breathing rings
  "mind-and-wellness": () => (
    <Frame>
      <circle cx="320" cy="200" r="150" strokeOpacity="0.15" />
      <circle cx="320" cy="200" r="118" strokeOpacity="0.3" />
      <circle cx="320" cy="200" r="86" strokeOpacity="0.55" />
      <circle cx="320" cy="200" r="54" fill={APRICOT} stroke="none" />
    </Frame>
  ),
};

export function CategoryArt({ category }: { category?: string }) {
  const scene = category ? scenes[category] : undefined;
  if (scene) return <>{scene()}</>;
  return <HorizonScene className="absolute inset-0 h-full w-full" />;
}
