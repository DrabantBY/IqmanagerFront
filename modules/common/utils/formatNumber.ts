export const formatNumber = (price: number, locale = 'ru-RU'): string => {
  const formatter = new Intl.NumberFormat(locale);

  return formatter.format(price);
};
