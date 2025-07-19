import { DEFAULT_LOCALE } from '@common/const';

export const formatDate = (
  date: Date,
  key: 'year' | 'month',
  locale: string = DEFAULT_LOCALE,
) => {
  const options = {
    year: 'numeric',
    month: 'long',
  };

  return new Intl.DateTimeFormat(locale, { [key]: options[key] }).format(date);
};
