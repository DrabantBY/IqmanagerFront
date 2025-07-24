import { DEFAULT_LOCALE } from '@common/const';

export const formatNumber = (
  price: number,
  locale: string = DEFAULT_LOCALE,
): string => new Intl.NumberFormat(locale).format(price);
