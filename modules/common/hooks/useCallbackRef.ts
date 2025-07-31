import { useRef, useInsertionEffect, useCallback } from 'react';

export const useCallbackRef = <T extends (...args: unknown[]) => any>(
  fn: T,
) => {
  const fnRef = useRef(fn);

  useInsertionEffect(() => {
    fnRef.current = fn;
  }, [fn]);

  return useCallback(
    (...args: Parameters<T>) => fnRef.current.apply(null, args),
    [fnRef],
  );
};
