import { useEffect, useState } from "react";

/**
 * Debounce rapid value updates (e.g., search input) to minimize redundant requests.
 * @param {*} value
 * @param {number} delayMs
 * @returns {*}
 */
export function useDebounce(value, delayMs = 300) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delayMs);
    return () => clearTimeout(timer);
  }, [value, delayMs]);

  return debounced;
}
