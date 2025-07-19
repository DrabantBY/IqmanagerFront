import { DEFAULT_CURRENCY, DEFAULT_LOCALE } from '@common/const';

export const formatCurrency = (
  price: number,
  currency: string = DEFAULT_CURRENCY,
  locale: string = DEFAULT_LOCALE,
): string => {
  const options: Intl.NumberFormatOptions = {
    style: 'currency',
    currency,
    useGrouping: false,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  };

  return new Intl.NumberFormat(locale, options).format(price);
};
