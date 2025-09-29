import { DURATION } from '@common/const';

export const debounce = <T extends (...args: unknown[]) => unknown>(
  fn: T,
  ms: number = DURATION,
) => {
  var timer: ReturnType<typeof setTimeout>;

  return function (...args: Parameters<T>) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), ms);
  };
};
