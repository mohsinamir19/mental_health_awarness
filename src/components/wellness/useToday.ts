"use client";

import { useSyncExternalStore } from "react";
import { dateKey } from "@/data/wellness/dates";

function subscribe(cb: () => void) {
  const id = window.setInterval(cb, 60_000);
  document.addEventListener("visibilitychange", cb);
  return () => {
    window.clearInterval(id);
    document.removeEventListener("visibilitychange", cb);
  };
}

/** Local date key (YYYY-MM-DD), or null during server render / hydration. Updates after midnight. */
export function useToday(): string | null {
  return useSyncExternalStore(subscribe, () => dateKey(), () => null);
}

function subscribeMotion(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

/** True if the visitor prefers reduced motion. False on the server. */
export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeMotion,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}
