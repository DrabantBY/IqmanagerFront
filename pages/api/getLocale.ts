import fs from 'fs';
import { CountryCode } from 'libphonenumber-js/types';
import { LocalesEnum } from '../../components/Modal/LanguageAndLocation/LanguageSelection';

interface IEntry {
  name: string;
  alpha2: CountryCode;
  default_locale: 'ps-AF';
  currency: 'AFN';
  languages: LocalesEnum[];
  emoji: '🇦🇫';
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

  const foundEntry = data.find(
    (entry) => entry.alpha2.toLowerCase() === countryCode.toLowerCase(),
  );

  if (!foundEntry) {
    return res.status(404).json({ error: 'Country not found' });
  }

  const locales = foundEntry.languages;

  res.status(200).json(locales);
}
