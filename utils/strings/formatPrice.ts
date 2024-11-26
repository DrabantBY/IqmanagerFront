import { LocalesEnum } from '../../components/Modal/LanguageAndLocation/LanguageSelection';
import { CurrencyEnum, getCurrencyIcon } from '../currency/getCurrencyIcon';
import { toReadableNumber } from './toReadableNumber';

export const formatPrice = (
  price: number,
  currency: CurrencyEnum,
  locale: LocalesEnum,
) => {
  let str = `${toReadableNumber(price)} ${getCurrencyIcon(currency)}`;
  if (locale !== LocalesEnum.ru && currency === CurrencyEnum.RUB) {
    str += ` (${currency})`;
  }
  return str;
};
