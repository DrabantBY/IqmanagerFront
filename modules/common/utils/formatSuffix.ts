import { DEFAULT_LOCALE, SUFFIXES } from '@common/const';

export const formatSuffix = (digit: number, word: string) =>
  `${digit} ${word}${SUFFIXES[digit % 10]}`;

export const formatIntlSuffix = (
  digit: number,
  unit: string,
  locale: string = DEFAULT_LOCALE,
) => {
  const options = {
    style: 'unit',
    unit,
    unitDisplay: 'long',
  } satisfies Intl.NumberFormatOptions;

  return new Intl.NumberFormat(locale, options).format(digit);
};
