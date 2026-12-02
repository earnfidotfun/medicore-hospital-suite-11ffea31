import { useCallback, useSyncExternalStore } from "react";

// Tiny persistent collection store: seeded demo rows, saved per browser in localStorage.
type Listener = () => void;
const cache = new Map<string, unknown>();
const listeners = new Map<string, Set<Listener>>();
const PREFIX = "mc:v1:";

function read<T>(key: string, seed: T): T {
  if (cache.has(key)) return cache.get(key) as T;
  let v = seed;
  if (typeof window !== "undefined") {
    try {
      const raw = window.localStorage.getItem(PREFIX + key);
      if (raw) v = JSON.parse(raw) as T;
    } catch { /* ignore corrupt storage */ }
  }
  cache.set(key, v);
  return v;
}
function write<T>(key: string, v: T) {
  cache.set(key, v);
  try { window.localStorage.setItem(PREFIX + key, JSON.stringify(v)); } catch { /* quota */ }
  listeners.get(key)?.forEach((l) => l());
}

export function useStored<T>(key: string, seed: T) {
  const subscribe = useCallback((l: Listener) => {
    if (!listeners.has(key)) listeners.set(key, new Set());
    listeners.get(key)!.add(l);
    return () => { listeners.get(key)?.delete(l); };
  }, [key]);
  const value = useSyncExternalStore(subscribe, () => read(key, seed), () => seed);
  const set = useCallback((next: T | ((prev: T) => T)) => {
    const prev = read(key, seed);
    write(key, typeof next === "function" ? (next as (p: T) => T)(prev) : next);
  }, [key, seed]);
  return [value, set] as const;
}

export function useCollection<T extends { id: string }>(key: string, seed: T[]) {
  const [rows, set] = useStored<T[]>(key, seed);
  const add = useCallback((row: T) => set((r) => [row, ...r]), [set]);
  const update = useCallback((id: string, patch: Partial<T>) => set((r) => r.map((x) => (x.id === id ? { ...x, ...patch } : x))), [set]);
  const remove = useCallback((id: string) => set((r) => r.filter((x) => x.id !== id)), [set]);
  return { rows, set, add, update, remove };
}

export function resetDemoData() {
  Object.keys(window.localStorage).filter((k) => k.startsWith(PREFIX)).forEach((k) => window.localStorage.removeItem(k));
  window.location.reload();
}

let n = 0;
export const uid = (p = "id") => `${p}-${Date.now().toString(36)}${(n++).toString(36)}`;
