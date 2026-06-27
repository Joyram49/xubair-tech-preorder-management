import { useEffect, useState } from "react";

/**
 * Returns a copy of `value` that only updates after `delayMs` has passed
 * without `value` changing again. Standard debounce-by-value pattern —
 * used to avoid firing a server lookup on every keystroke.
 */
export function useDebouncedValue<T>(value: T, delayMs: number): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timeout = setTimeout(() => setDebounced(value), delayMs);
    return () => clearTimeout(timeout);
  }, [value, delayMs]);

  return debounced;
}
