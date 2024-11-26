export const getAutoRejectTime = (hoursUntilEvent: number): number => {
  if (hoursUntilEvent <= 0) return 0;
  if (hoursUntilEvent <= 24) return 1 * 60 * 60 * 1000; // 1 час
  if (hoursUntilEvent <= 48) return 2 * 60 * 60 * 1000; // 2 часа
  if (hoursUntilEvent <= 72) return 3 * 60 * 60 * 1000; // 3 часа
  if (hoursUntilEvent <= 240) return 24 * 60 * 60 * 1000; // 24 часа
  if (hoursUntilEvent <= 720) return 48 * 60 * 60 * 1000; // 48 часов
  return 48 * 60 * 60 * 1000; // 48 часов для всего остального
};

export const getCancelTime = (hoursUntilEvent: number): number => {
  if (hoursUntilEvent <= 0) return 0;
  if (hoursUntilEvent <= 24) return 1 * 60 * 60 * 1000; // 1 час
  if (hoursUntilEvent <= 48) return 3 * 60 * 60 * 1000; // 3 часа
  if (hoursUntilEvent <= 72) return 4 * 60 * 60 * 1000; // 4 часа
  if (hoursUntilEvent <= 240) return 24 * 60 * 60 * 1000; // 24 часа
  if (hoursUntilEvent <= 720) return 120 * 60 * 60 * 1000; // 120 часов
  return 240 * 60 * 60 * 1000; // 240 часов для всего остального
};
