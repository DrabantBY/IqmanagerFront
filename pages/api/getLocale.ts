import fs from 'fs';
import { CountryCode } from 'libphonenumber-js/types';
import { LocalesEnum } from '../../components/Modal/LanguageAndLocation/LanguageSelection';

interface IEntry {
  name: string;
  alpha2: CountryCode;
  // "alpha3": "AFG",
  // "numeric": "004",
  // "locales": [
  //   "ps-AF",
  //   "fa-AF",
  //   "uz-Arab-AF"
  // ],
  default_locale: 'ps-AF';
  currency: 'AFN';
  // "currency_name": "Afghani",
  languages: LocalesEnum[];
  // "capital": "Kabul",
  emoji: '🇦🇫';
  // "emojiU": "U+1F1E6 U+1F1EB",
  // "fips": "AF",
  // "internet": "AF",
  // "continent": "Asia",
  // "region": "South Asia"
}

export default function handler(req, res) {
  let data: IEntry[] = [];
  const countryCode = 'GB';
  try {
    data = JSON.parse(
      fs.readFileSync(
        `${process.cwd()}/public/countryLocaleMapping.json`,
        'utf-8',
      ),
    );
  } catch (error) {
    data = [];
  }

  const locales = data.find(
    (entry) => entry.alpha2.toLowerCase() === countryCode.toLowerCase(),
  ).languages;

  res.status(200).json(locales);
}
