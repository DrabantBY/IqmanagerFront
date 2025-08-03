import { useRef, useInsertionEffect, useCallback } from 'react';

export const useCallbackRef = <T extends (...args: unknown[]) => unknown>(
  fn: T,
) => {
  const fnRef = useRef<T>(fn);

  useInsertionEffect(() => {
    fnRef.current = fn;
  }, [fn]);

  return useCallback(
    (...args: Parameters<T>) => fnRef.current.apply(null, args),
    [fnRef],
  );
};
