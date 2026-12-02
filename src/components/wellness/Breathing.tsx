"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw, Volume2, VolumeX } from "lucide-react";
import { btnPrimary, btnQuiet, btnSecondary, cardBox } from "./shared";
import { usePrefersReducedMotion } from "./useToday";

type Kind = "in" | "holdFull" | "out" | "holdEmpty";

interface Phase {
  label: string;
  seconds: number;
  kind: Kind;
}

interface Pattern {
  id: string;
  name: string;
  description: string;
  note?: string;
  phases: Phase[];
}

const PATTERNS: Pattern[] = [
  {
    id: "slow",
    name: "Slow breathing",
    description: "In for 4, out for 6. Simple and easy to start with.",
    phases: [
      { label: "Breathe in", seconds: 4, kind: "in" },
      { label: "Breathe out", seconds: 6, kind: "out" },
    ],
  },
  {
    id: "box",
    name: "Box breathing",
    description: "4 in, 4 hold, 4 out, 4 hold. Even and steady.",
    phases: [
      { label: "Breathe in", seconds: 4, kind: "in" },
      { label: "Hold gently", seconds: 4, kind: "holdFull" },
      { label: "Breathe out", seconds: 4, kind: "out" },
      { label: "Hold gently", seconds: 4, kind: "holdEmpty" },
    ],
  },
  {
    id: "478",
    name: "4-7-8 (longer, optional)",
    description: "In for 4, hold 7, out for 8. A longer pattern.",
    note: "Longer holds are not for everyone. Go gently, skip the hold if it feels uncomfortable, and stop any time.",
    phases: [
      { label: "Breathe in", seconds: 4, kind: "in" },
      { label: "Hold gently", seconds: 7, kind: "holdFull" },
      { label: "Breathe out", seconds: 8, kind: "out" },
    ],
  },
];

const MIN = 0.55;
const MAX = 1;

interface RunState {
  phase: number;
  phaseMs: number;
  totalMs: number;
  started: boolean;
}
const INITIAL: RunState = { phase: 0, phaseMs: 0, totalMs: 0, started: false };

function scaleFor(p: Phase, progress: number): number {
  const e = progress < 0.5 ? 2 * progress * progress : 1 - Math.pow(-2 * progress + 2, 2) / 2;
  switch (p.kind) {
    case "in":
      return MIN + (MAX - MIN) * e;
    case "out":
      return MAX - (MAX - MIN) * e;
    case "holdFull":
      return MAX;
    default:
      return MIN;
  }
}

function fmt(ms: number) {
  const s = Math.floor(ms / 1000);
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}

interface AudioBits {
  ctx: AudioContext;
  gain: GainNode;
}

export default function Breathing() {
  const [patternId, setPatternId] = useState("slow");
  const [running, setRunning] = useState(false);
  const [s, setS] = useState<RunState>(INITIAL);
  const [sound, setSound] = useState(false);
  const [announce, setAnnounce] = useState("");
  const audio = useRef<AudioBits | null>(null);
  const reduced = usePrefersReducedMotion();

  const pattern = PATTERNS.find((p) => p.id === patternId) ?? PATTERNS[0];

  useEffect(() => {
    if (!running) return;
    let last = performance.now();
    const id = window.setInterval(() => {
      const now = performance.now();
      const dt = Math.min(now - last, 250);
      last = now;
      setS((prev) => {
        let { phase, phaseMs } = prev;
        phaseMs += dt;
        while (phaseMs >= pattern.phases[phase].seconds * 1000) {
          phaseMs -= pattern.phases[phase].seconds * 1000;
          phase = (phase + 1) % pattern.phases.length;
        }
        return { phase, phaseMs, totalMs: prev.totalMs + dt, started: true };
      });
    }, 50);
    return () => window.clearInterval(id);
  }, [running, pattern]);

  // Soft ambient tone follows (sound on) AND (running).
  useEffect(() => {
    const a = audio.current;
    if (!a) return;
    const target = sound && running ? 0.05 : 0;
    a.gain.gain.setTargetAtTime(target, a.ctx.currentTime, 0.4);
  }, [sound, running]);

  useEffect(
    () => () => {
      audio.current?.ctx.close().catch(() => {});
      audio.current = null;
    },
    [],
  );

  const toggleSound = useCallback(() => {
    if (sound) {
      setSound(false);
      return;
    }
    try {
      if (!audio.current) {
        const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!Ctor) return;
        const ctx = new Ctor();
        const gain = ctx.createGain();
        gain.gain.value = 0;
        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 600;
        [110, 164.81, 220].forEach((f, i) => {
          const o = ctx.createOscillator();
          o.type = "sine";
          o.frequency.value = f;
          const g = ctx.createGain();
          g.gain.value = i === 2 ? 0.25 : 0.5;
          o.connect(g).connect(filter);
          o.start();
        });
        filter.connect(gain).connect(ctx.destination);
        audio.current = { ctx, gain };
      }
      audio.current.ctx.resume().catch(() => {});
      setSound(true);
    } catch {
      setSound(false);
    }
  }, [sound]);

  function start() {
    setRunning(true);
    setAnnounce("Started. Breathe at your own comfortable pace.");
  }
  function pause() {
    setRunning(false);
    setAnnounce("Paused.");
  }
  function restart() {
    setS(INITIAL);
    setRunning(true);
    setAnnounce("Restarted.");
  }
  function choose(id: string) {
    setPatternId(id);
    setRunning(false);
    setS(INITIAL);
  }

  const cur = pattern.phases[Math.min(s.phase, pattern.phases.length - 1)];
  const progress = Math.min(s.phaseMs / (cur.seconds * 1000), 1);
  const scale = reduced ? 1 : s.started ? scaleFor(cur, progress) : MIN;
  const remaining = Math.max(1, Math.ceil(cur.seconds - s.phaseMs / 1000));
  const label = !s.started ? "Ready when you are" : cur.label;

  return (
    <div className="space-y-6">
      <div className={`${cardBox} flex flex-col items-center py-10`}>
        <div className="relative flex h-72 w-72 items-center justify-center sm:h-80 sm:w-80" aria-hidden={false}>
          <div className="absolute inset-0 rounded-full border border-line bg-mist-100/50" aria-hidden="true" />
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-mist-100"
            style={{
              transform: `scale(${scale})`,
              transition: reduced ? "none" : "transform 80ms linear",
              willChange: "transform",
            }}
          />
          <div className="relative text-center">
            <p className="font-heading text-2xl font-semibold text-teal-700 sm:text-3xl">{label}</p>
            {s.started && <p className="mt-1 text-4xl font-semibold tabular-nums text-ink">{remaining}</p>}
          </div>
        </div>
        <p className="mt-6 text-lg tabular-nums text-ink-muted" aria-label="Session time">
          Session {fmt(s.totalMs)}
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          {running ? (
            <button type="button" onClick={pause} className={btnPrimary}>
              <Pause className="h-5 w-5" aria-hidden="true" /> Pause
            </button>
          ) : (
            <button type="button" onClick={start} className={btnPrimary}>
              <Play className="h-5 w-5" aria-hidden="true" /> {s.started ? "Resume" : "Start"}
            </button>
          )}
          <button type="button" onClick={restart} disabled={!s.started} className={btnSecondary}>
            <RotateCcw className="h-5 w-5" aria-hidden="true" /> Restart
          </button>
          <button type="button" onClick={toggleSound} aria-pressed={sound} className={btnQuiet}>
            {sound ? <Volume2 className="h-5 w-5" aria-hidden="true" /> : <VolumeX className="h-5 w-5" aria-hidden="true" />}
            {sound ? "Soft sound on (mute)" : "Soft sound off"}
          </button>
        </div>
        <p className="sr-only" role="status" aria-live="polite">
          {announce}
        </p>
        <p className="mt-5 max-w-prose text-center text-sm text-ink-muted">
          Stop whenever you like. If you feel dizzy or uncomfortable, pause and breathe normally.
          {reduced && " Reduced motion is on, so the circle stays still and the words and numbers guide you."}
        </p>
      </div>

      <fieldset className={cardBox}>
        <legend className="px-1 font-heading text-lg font-semibold">Pattern</legend>
        <div className="mt-2 grid gap-3 md:grid-cols-3">
          {PATTERNS.map((p) => (
            <label
              key={p.id}
              className={`cursor-pointer rounded-card border p-4 has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-teal-700 ${
                p.id === patternId ? "border-teal-700 bg-mist-100 ring-2 ring-teal-700" : "border-line bg-surface hover:bg-mist-100"
              }`}
            >
              <input
                type="radio"
                name="pattern"
                value={p.id}
                checked={p.id === patternId}
                onChange={() => choose(p.id)}
                className="sr-only"
              />
              <span className="block font-semibold text-teal-700">{p.name}</span>
              <span className="mt-1 block text-sm text-ink-muted">{p.description}</span>
              {p.note && <span className="mt-2 block text-sm text-ink">{p.note}</span>}
            </label>
          ))}
        </div>
      </fieldset>
    </div>
  );
}
