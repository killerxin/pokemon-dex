import { useEffect, useState, useRef } from 'react';
export function read<T>(key: string, fallback: T): T {
  try {
    const value = JSON.parse(localStorage.getItem('pokedex_' + key) ?? 'null');
    return value !== null &&
      typeof value === typeof fallback &&
      Array.isArray(value) === Array.isArray(fallback)
      ? value
      : fallback;
  } catch {
    return fallback;
  }
}
export function save(key: string, value: unknown) {
  try {
    localStorage.setItem('pokedex_' + key, JSON.stringify(value));
  } catch {
    window.dispatchEvent(new Event('storagefull'));
  }
}
export function useSaved<T>(key: string, initial: T, restore?: (saved: T) => T) {
  const [value, set] = useState<T>(() => {
    const stored = read(key, initial);
    return restore ? restore(stored) : stored;
  });
  // Reading a legacy team must not rewrite it just because the page was opened.
  const previous = useRef(value);
  useEffect(() => {
    if (previous.current !== value) {
      save(key, value);
      previous.current = value;
    }
  }, [value, key]);
  return [value, set] as const;
}
