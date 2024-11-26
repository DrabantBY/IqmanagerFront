import { LocalesEnum } from "../../../LanguageAndLocation/LanguageSelection";
import DateSelectionForm, {
  checkDayIsYesterday,
  daysInMonth,
  generateMonth,
  getWeekdaysByLocale,
  returnYearMonthString,
  stampToYear,
} from "./DateSelectionForm";
import { returnMonthName } from "../../OrderModal";
import { render, screen } from "@testing-library/react";
// import { useField } from "formik";

jest.mock("formik"); // formik package is auto mocked
describe("date selection works", () => {
  it("renders date selection container", () => {
    const mockMeta = {
      touched: false,
      error: "",
      initialError: "",
      initialTouched: false,
      initialValue: "",
      value: "",
    };
    const mockField = {
      value: "",
      checked: false,
      onChange: jest.fn(),
      onBlur: jest.fn(),
      multiple: undefined,
      name: "date",
    };
    const useField = jest.fn().mockReturnValue([mockField, mockMeta]);

    // useField.mockReturnValue([mockField, mockMeta]);

    render(<DateSelectionForm name="date" label="Date Selection" />);
    expect(screen.getAllByText(1)).toBeInTheDocument();
  });
});

it("returns year-month string according to locale", () => {
  expect(returnYearMonthString(2022, 0, LocalesEnum.ru)).toBe("Январь 2022");
  expect(returnYearMonthString(2022, 1, LocalesEnum.ru)).toBe("Февраль 2022");
  expect(returnYearMonthString(2022, 0, LocalesEnum.en)).toBe("January 2022");
  expect(returnYearMonthString(2022, 1, LocalesEnum.en)).toBe("February 2022");
});

it("generates an array of weekday names according to locale", () => {
  const russianWeekdays = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];
  const englishWeekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  let month = generateMonth(2022, 0);
  let weekdays = getWeekdaysByLocale(month[2], LocalesEnum.ru);
  expect(weekdays).toEqual(russianWeekdays);
  month = generateMonth(2024, 5);
  weekdays = getWeekdaysByLocale(month[2], LocalesEnum.ru);
  expect(weekdays).toEqual(russianWeekdays);
  month = generateMonth(2023, 2);
  weekdays = getWeekdaysByLocale(month[2], LocalesEnum.ru);
  expect(weekdays).toEqual(russianWeekdays);
  month = generateMonth(2067, 8);
  weekdays = getWeekdaysByLocale(month[2], LocalesEnum.ru);
  expect(weekdays).toEqual(russianWeekdays);
  // ENGLISH
  month = generateMonth(2024, 5);
  weekdays = getWeekdaysByLocale(month[2], LocalesEnum.en);
  expect(weekdays).toEqual(englishWeekdays);
  month = generateMonth(2023, 2);
  weekdays = getWeekdaysByLocale(month[2], LocalesEnum.en);
  expect(weekdays).toEqual(englishWeekdays);
  month = generateMonth(2067, 8);
  weekdays = getWeekdaysByLocale(month[2], LocalesEnum.en);
  expect(weekdays).toEqual(englishWeekdays);
});

it("returns a month name according to locale selected", () => {
  expect(returnMonthName(2022, 0, LocalesEnum.ru)).toBe("Январь");
  expect(returnMonthName(2022, 1, LocalesEnum.ru)).toBe("Февраль");
  expect(returnMonthName(2022, 0, LocalesEnum.en)).toBe("January");
  expect(returnMonthName(2022, 1, LocalesEnum.en)).toBe("February");
});

it("checks if a day is a yesterday to another day", () => {
  const mainDay = new Date(2022, 3, 31);
  const yesterday = new Date(2022, 3, 30);
  const dayBeforeYesterday = new Date(2022, 3, 29);
  const veryFarAwayDay = new Date(2022, 1, 15);
  const tomorrow = new Date(2022, 4, 1);

  expect(checkDayIsYesterday(mainDay, yesterday)).toBe(true);
  expect(checkDayIsYesterday(mainDay, dayBeforeYesterday)).toBe(true);
  expect(checkDayIsYesterday(mainDay, veryFarAwayDay)).toBe(true);
  expect(checkDayIsYesterday(mainDay, tomorrow)).toBe(false);
});

describe("gets number of days in a month", () => {
  const testData: { month: number; year: number; res: number }[] = [
    {
      month: 0,
      res: 31,
      year: 2022,
    },
    {
      month: 12,
      res: 31,
      year: 2022,
    },
    {
      month: 1,
      res: 28,
      year: 2022,
    },
    {
      month: 5,
      res: 30,
      year: 2022,
    },
  ];
  testData.forEach((item) => {
    it(`in month ${item.month} of year ${item.year} there should be ${item.res} days`, () => {
      expect(daysInMonth(item.month, item.year)).toBe(item.res);
    });
  });
});

it("gets year from timestamp", () => {
  const ts = new Date();
  expect(stampToYear(ts)).toBe(ts.getFullYear());
});

describe("generates days in a calendar-style month", () => {
  const checkData = [
    {
      year: 2022, //jan 2022
      month: 0,
      numDays: 31,
      firstWeekday: 5,
      lastWeekday: 0,
    },
    {
      year: 2022, //mar 2022
      month: 2,
      numDays: 31,
      firstWeekday: 1,
      lastWeekday: 3,
    },
    {
      year: 2022, //feb 2022
      month: 1,
      numDays: 28,
      firstWeekday: 1,
      lastWeekday: 0,
    },
    {
      year: 2022, //feb 2022
      month: 11,
      numDays: 31,
      firstWeekday: 3,
      lastWeekday: 5,
    },
    {
      year: 2025, //feb 2025
      month: 0,
      numDays: 31,
      firstWeekday: 2,
      lastWeekday: 4,
    },
    {
      year: 2025, //feb 2025
      month: 11,
      numDays: 31,
      firstWeekday: 0,
      lastWeekday: 2,
    },
    {
      year: 2025, //jun 2025
      month: 5,
      numDays: 30,
      firstWeekday: 6,
      lastWeekday: 0,
    },
    {
      year: 2025, //aug 2025
      month: 7,
      numDays: 31,
      firstWeekday: 4,
      lastWeekday: 6,
    },
  ];

  test.each(checkData)(`generates month`, (i) => {
    const res = generateMonth(i.year, i.month).flat();
    const nonNullDays = res.filter((day) => day.date !== null);

    const firstWeekday = nonNullDays[0].weekday;
    const lastWeekday = nonNullDays[nonNullDays.length - 1].weekday;
    const numDays = nonNullDays.length;

    expect(numDays).toBe(i.numDays);
    expect(lastWeekday).toBe(i.lastWeekday);
    expect(firstWeekday).toBe(i.firstWeekday);
  });
});
