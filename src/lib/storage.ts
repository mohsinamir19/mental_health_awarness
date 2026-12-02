"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

/**
 * Safe, versioned localStorage hooks.
 * - Keys are namespaced and versioned: "steadyground:v1:<name>".
 * - Server render and the first hydration render always see the fallback (no mismatch);
 *   the stored value appears right after hydration.
 * - Missing, corrupted or unavailable storage never throws. If localStorage is blocked,
 *   values live in memory for the current visit only (`persistent` is false).
 */

const PREFIX = "steadyground:v1:";
const memory = new Map<string, string>();
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === null || e.key.startsWith(PREFIX)) cb();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

function readRaw(key: string): string | null {
  try {
    const v = window.localStorage.getItem(key);
    if (v !== null) return v;
  } catch {
    /* storage unavailable */
  }
  return memory.get(key) ?? null;
}

function writeRaw(key: string, value: string): boolean {
  memory.set(key, value);
  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

function removeRaw(key: string) {
  memory.delete(key);
  try {
    window.localStorage.removeItem(key);
  } catch {
    /* ignore */
  }
}

function noopSubscribe() {
  return () => {};
}

/** True once running in the browser after hydration. */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
}

function storageWorks(): boolean {
  try {
    const k = `${PREFIX}__probe`;
    window.localStorage.setItem(k, "1");
    window.localStorage.removeItem(k);
    return true;
  } catch {
    return false;
  }
}

export interface StoredState<T> {
  value: T;
  /** False until hydrated on the client. Show a loading state while false. */
  ready: boolean;
  /** True when saved data existed but could not be read (it is ignored until you save). */
  corrupted: boolean;
  /** False when the browser blocks localStorage (data lasts for this visit only). */
  persistent: boolean;
  set: (next: T | ((prev: T) => T)) => void;
  clear: () => void;
}

/**
 * @param name     storage key suffix, e.g. "mood-history"
 * @param fallback stable (module-level) default value
 * @param validate stable function returning a cleaned value, or null if the parsed JSON is unusable
 */
export function useStoredState<T>(name: string, fallback: T, validate: (v: unknown) => T | null): StoredState<T> {
  const key = PREFIX + name;
  const getSnapshot = useCallback(() => readRaw(key), [key]);
  const raw = useSyncExternalStore(subscribe, getSnapshot, () => null);
  const ready = useHydrated();

  const parsed = useMemo(() => {
    if (raw === null) return { value: fallback, corrupted: false };
    try {
      const v = validate(JSON.parse(raw));
      return v === null ? { value: fallback, corrupted: true } : { value: v, corrupted: false };
    } catch {
      return { value: fallback, corrupted: true };
    }
  }, [raw, fallback, validate]);

  const set = useCallback(
    (next: T | ((prev: T) => T)) => {
      let prev = fallback;
      try {
        const cur = readRaw(key);
        if (cur !== null) {
          const v = validate(JSON.parse(cur));
          if (v !== null) prev = v;
        }
      } catch {
        /* start fresh over corrupted data */
      }
      const value = typeof next === "function" ? (next as (p: T) => T)(prev) : next;
      writeRaw(key, JSON.stringify(value));
      emit();
    },
    [key, fallback, validate],
  );

  const clear = useCallback(() => {
    removeRaw(key);
    emit();
  }, [key]);

  const persistent = ready ? storageWorks() : true;

  return { value: parsed.value, ready, corrupted: parsed.corrupted, persistent, set, clear };
}
