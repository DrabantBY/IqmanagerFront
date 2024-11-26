import { LocalesEnum } from '../components/Modal/LanguageAndLocation/LanguageSelection';

const formatEventDate = ({
  dateEvent,
  locale,
  needTime = true,
}: {
  dateEvent: number;
  locale: LocalesEnum;
  needTime?: boolean;
}) => {
  const date = new Date(dateEvent * 1000);
  const offset = new Date().getTimezoneOffset() * 60 * 1000;

  const timeWithOffset = new Date(Number(date) - offset);
  const withTime = new Intl.DateTimeFormat(locale, {
    dateStyle: 'medium',
    timeStyle: 'medium',
  }).format(timeWithOffset);
  const withoutTime = new Intl.DateTimeFormat(locale, {
    dateStyle: 'medium',
  }).format(timeWithOffset);
  return needTime ? withTime : withoutTime;
};

export default formatEventDate;
