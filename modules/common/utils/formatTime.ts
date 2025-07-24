export const formatTime = (value: number): string => {
  if (value === 1440) return '24:00';

  const h = `${Math.floor(value / 60)}`;
  const m = `${value % 60}`;

  return `${h.padStart(2, '0')}:${m.padStart(2, '0')}`;
};
