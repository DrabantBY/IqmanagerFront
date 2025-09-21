export const pickObjectProps = <T extends object>(
  obj: T,
  keys: (keyof T)[],
): Partial<T> => {
  return keys.reduce<Partial<T>>((acc, key) => {
    acc[key] = obj[key];
    return acc;
  }, {});
};
