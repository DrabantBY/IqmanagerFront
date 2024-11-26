import { LocalesEnum } from '../../../LanguageAndLocation/LanguageSelection';

import {
  CalendarDataType,
  CalendarStatusEnum,
  getHourMinuteString,
  getIntervalCalendarStatus,
  returnDayMonth,
} from './TimeSelectionForm';

it('formats hours and minuts correctly', () => {
  let a = new Date(2022, 1, 1, 0, 0);
  expect(getHourMinuteString(a)).toBe('00:00');
  a = new Date(2022, 1, 1, 10, 0);
  expect(getHourMinuteString(a)).toBe('10:00');
  a = new Date(2022, 1, 1, 10, 10);
  expect(getHourMinuteString(a)).toBe('10:10');
  a = new Date(2022, 1, 1, 10, 10);
});

it('get a list of calendar statuses', () => {
  // getIntervalCalendarStatus
  const timestamp = new Date(2022, 4, 21, 15); //may 21 2022
  const calendarData: CalendarDataType[] = [
    {
      id: 1,
      beginDate: 1652616000,
      endDate: 1652630400,
      changePrice: 0,
      status: CalendarStatusEnum.BUSY,
    },
    {
      id: 2,
      beginDate: 1652572800,
      endDate: 1652659200,
      changePrice: 0,
      status: CalendarStatusEnum.BUSY,
    },
    {
      id: 3,
      beginDate: 1653033600,
      endDate: 1653076800,
      changePrice: 10,
      status: CalendarStatusEnum.PRICE_UP,
    },
    {
      id: 4,
      beginDate: 1653120000,
      endDate: 1653163200,
      changePrice: 20,
      status: CalendarStatusEnum.PRICE_DOWN,
    },
    {
      id: 5,
      beginDate: 1653134400,
      endDate: 1653163200,
      changePrice: 25,
      status: CalendarStatusEnum.PRICE_DOWN_FOR_AGENT,
    },
    {
      id: 1876,
      beginDate: 1652800138,
      endDate: 1652807350,
      changePrice: 0,
      status: CalendarStatusEnum.BUSY,
    },
  ];

  const res = getIntervalCalendarStatus(timestamp, calendarData);
  expect(res).toHaveLength(2);
  expect(res.map((item) => item.status)).toContain(
    CalendarStatusEnum.PRICE_DOWN,
  );
  expect(res.map((item) => item.status)).toContain(
    CalendarStatusEnum.PRICE_DOWN_FOR_AGENT,
  );
});

it('formats day and month according to locale', () => {
  expect(returnDayMonth(2022, 1, 1, LocalesEnum.ru)).toBe('1 Февр.');
  expect(returnDayMonth(2022, 1, 10, LocalesEnum.ru)).toBe('10 Февр.');
  expect(returnDayMonth(2022, 0, 1, LocalesEnum.ru)).toBe('1 Янв.');
  expect(returnDayMonth(2022, 0, 10, LocalesEnum.ru)).toBe('10 Янв.');

  expect(returnDayMonth(2022, 1, 1, LocalesEnum.en)).toBe('Feb 1');
  expect(returnDayMonth(2022, 1, 10, LocalesEnum.en)).toBe('Feb 10');
  expect(returnDayMonth(2022, 0, 1, LocalesEnum.en)).toBe('Jan 1');
  expect(returnDayMonth(2022, 0, 10, LocalesEnum.en)).toBe('Jan 10');
});
