export const getLocalStorage = <T extends unknown>(
  key: string,
  value: T,
): T => {
  if (typeof window === 'undefined') return value;
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : value;
};
