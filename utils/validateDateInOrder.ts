export const toValidDateInOrder = (input: string | number): Date | null => {
  if (!input) return null;

  if (typeof input === 'number' || /^\d+$/.test(input)) {
    const ts = Number(input);
    const date = ts < 1e12 ? new Date(ts * 1000) : new Date(ts);
    return isNaN(date.getTime()) ? null : date;
  }

  const date = new Date(input);
  return isNaN(date.getTime()) ? null : date;
};
