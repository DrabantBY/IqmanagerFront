import { LocalesEnum } from "components/Modal/LanguageAndLocation/LanguageSelection";
import { toTitleCase } from "utils/strings/toTitleCase";

export enum DayTypeEnum {
  AVAILABLE,
  NOT_AVAILABLE,
}

export interface DateType {
  date: number | null;
  month: number | null;
  year: number | null;
  weekday: number;
  type: DayTypeEnum;
}
export const getDayInfo = (stamp: Date) => {
  const date = stamp.getDate();
  const month = stamp.getMonth();
  const year = stamp.getFullYear();
  return { date, month, year };
};

export const returnMonthName = (
  year: number,
  month: number,
  loc: LocalesEnum,
) => {
  const date = new Date(year, month);
  return toTitleCase(date.toLocaleString(loc, { month: 'long' }));
};
