export const formatCurrency = (
  price: number,
  currency = 'RUB',
  locale = 'ru-RU',
): string => {
  const options: Intl.NumberFormatOptions = {
    style: 'currency',
    currency,
    useGrouping: false,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  };

  const formatter = new Intl.NumberFormat(locale, options);

  return formatter.format(price);
};
