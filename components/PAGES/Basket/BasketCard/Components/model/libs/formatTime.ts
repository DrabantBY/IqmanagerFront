export const formatTimeLeft = (milliseconds: number) => {
  const totalSeconds = Math.floor(milliseconds / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return `${days > 0 ? `${days}д ` : ''}${hours}ч ${minutes}м ${seconds}с`;
};

export const differenceInHours = (dateLeft, dateRight) => {
  const diffInMilliseconds = dateRight - dateLeft; // Разница в миллисекундах
  return Math.floor(diffInMilliseconds / (1000 * 60 * 60)); // Преобразование в часы
};

export const addMilliseconds = (date, milliseconds) => {
  return new Date(date.getTime() + milliseconds); // Создание новой даты с добавленными миллисекундами
};

export const toValidDate = (input: string | number): Date => {
  if (!input) return new Date(NaN);

  if (typeof input === 'number' || /^\d+$/.test(input)) {
    const ts = Number(input);
    const isSeconds = ts < 1e12;
    return new Date(isSeconds ? ts * 1000 : ts);
  }

  return new Date(input);
};
