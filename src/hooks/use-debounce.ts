'use client';

import { useEffect, useMemo, useRef } from 'react';

// Basic debounce implementation
function debounce<F extends (...args: any[]) => any>(fn: F, delay: number) {
  let timeout: ReturnType<typeof setTimeout> | null = null;
  return function (this: any, ...args: Parameters<F>) {
    if (timeout) {
      clearTimeout(timeout);
    }
    timeout = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
}

export function useDebounce<F extends (...args: any[]) => any>(
  callback: F,
  delay: number
) {
  const ref = useRef(callback);

  useEffect(() => {
    ref.current = callback;
  }, [callback]);

  const debouncedCallback = useMemo(() => {
    const func = (...args: Parameters<F>) => {
      ref.current?.(...args);
    };
    return debounce(func, delay);
  }, [delay]);

  return debouncedCallback;
}
