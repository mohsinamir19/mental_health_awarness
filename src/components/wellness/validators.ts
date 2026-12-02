/** Tolerant validators for stored data: bad items are dropped, not fatal. */

export function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

export function listOf<T>(item: (v: unknown) => T | null) {
  return (v: unknown): T[] | null => {
    if (!Array.isArray(v)) return null;
    return v.map(item).filter((x): x is T => x !== null);
  };
}

export function str(v: unknown, max = 2000): string | null {
  return typeof v === "string" ? v.slice(0, max) : null;
}
