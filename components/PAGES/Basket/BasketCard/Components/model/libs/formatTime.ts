export const formatTimeLeft = (milliseconds: number) => {
  const totalSeconds = Math.floor(milliseconds / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return `${hours}ч ${minutes}м ${seconds}с`;
};

export const differenceInHours = (dateLeft, dateRight) => {
  const diffInMilliseconds = dateRight - dateLeft; // Разница в миллисекундах
  return Math.floor(diffInMilliseconds / (1000 * 60 * 60)); // Преобразование в часы
};

export const addMilliseconds = (date, milliseconds) => {
  return new Date(date.getTime() + milliseconds); // Создание новой даты с добавленными миллисекундами
};