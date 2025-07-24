export const sortWords = (a: string, b: string) => {
  const aHasKey = a.endsWith('под ключ');
  const bHasKey = b.endsWith('под ключ');

  if (aHasKey && bHasKey)
    return a.localeCompare(b, 'ru', { sensitivity: 'base' });

  if (aHasKey) return -1;
  if (bHasKey) return 1;

  return a.localeCompare(b, 'ru', {
    sensitivity: 'base',
  });
};
