import { DEFAULT_LOCALE } from '@common/const';

export const formatClock = (
  date: Date,
  locale: string = DEFAULT_LOCALE,
): string => {
  const options: Intl.DateTimeFormatOptions = {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
    timeZone: 'UTC',
  };

  return new Intl.DateTimeFormat(locale, options).format(date);
};
