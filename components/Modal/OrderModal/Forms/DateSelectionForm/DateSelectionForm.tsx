import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/outline";
import { useField } from "formik";
import { useRouter } from "next/router";
import { Fragment } from "react";
import { toTitleCase } from "../../../../../utils/strings/toTitleCase";
import { LocalesEnum } from "../../../LanguageAndLocation/LanguageSelection";
import { FormikStepProps } from "../../../Formik/FormikStep";
import { DateType, DayTypeEnum, getDayInfo } from "../../OrderModal";

const DateSelectionForm = ({
  children,
  label,
  name,
}: FormikStepProps & {
  name: string;
}) => {
  const handleSelectDay = (date) => {
    helpers.setValue({
      year: date.year,
      date: date.date,
      month: date.month,
    });
  };
  const [value, meta, helpers] = useField(name);
  const today = getDayInfo(new Date());
  const router = useRouter();
  const locale = router.locale;
  const month = generateMonth(value.value.year, value.value.month);
  const goMonthBack = () => {
    const prevMonth = new Date(value.value.year, value.value.month - 1);
    if (Number(prevMonth) === Number(new Date(today.year, today.month))) {
      helpers.setValue({
        date: today.date,
        year: prevMonth.getFullYear(),
        month: prevMonth.getMonth(),
      });
      return;
    }
    helpers.setValue({
      date: 1,
      year: prevMonth.getFullYear(),
      month: prevMonth.getMonth(),
    });
  };
  const goMonthForward = () => {
    const nextMonth = new Date(value.value.year, value.value.month + 1);
    helpers.setValue({
      ...value.value,
      year: nextMonth.getFullYear(),
      month: nextMonth.getMonth(),
      date: 1,
    });
  };

  return (
    <Fragment key={"Date Selection Form"}>
      <div className="flex w-full justify-between items-center mb-6">
        <span
          onClick={goMonthBack}
          className={`h-8 w-8 rounded-md  p-1 mx-1 cursor-pointer ${
            value.value.year === today.year && value.value.month === today.month
              ? "bg-slate-100 opacity-30 pointer-events-none"
              : "bg-slate-100 hover:bg-slate-200"
          }`}
        >
          <ChevronLeftIcon className="h-full w-auto" />
        </span>
        <div className="text-lg font-medium">
          {returnYearMonthString(
            value.value.year,
            value.value.month,
            locale as LocalesEnum
          )}
        </div>
        <span
          onClick={goMonthForward}
          className="h-8 w-8 bg-slate-100 hover:bg-slate-200 rounded-md  p-1 mx-1 cursor-pointer"
        >
          <ChevronRightIcon className="h-full w-auto" />
        </span>
      </div>
      <div className="w-full">
        {/* WEEKDAY NAMES */}
        <div className="grid grid-cols-7">
          {getWeekdaysByLocale(month[2], locale as LocalesEnum).map(
            (weekday, index) => (
              <span
                key={`weekday-name-${weekday}`}
                className="text-lg overflow-hidden font-medium text-center  text-slate-800"
              >
                {weekday}
              </span>
            )
          )}
        </div>
      </div>
      <div className="mt-6">
        {month.map((week, index) => (
          <div key={`week-${index}`} className="grid grid-cols-7">
            {week.map((date, index) => {
              const isSelected =
                date.year === value.value.year &&
                date.month === value.value.month &&
                date.date === value.value.date;

              return (
                <div
                  className="flex items-center justify-center "
                  key={`calendar-date-val-${date.date}-${index}`}
                >
                  <button
                    type="button"
                    disabled={date.type === DayTypeEnum.NOT_AVAILABLE}
                    onClick={() => handleSelectDay(date)}
                    className={`shrink-0 h-9 w-9 transition-colors select-none ${
                      date.date
                        ? `${
                            isSelected
                              ? "bg-indigo-700 text-white font-medium hover:bg-indigo-600"
                              : "bg-white hover:bg-slate-200"
                          } cursor-pointer`
                        : "opacity-0 hidden select-none"
                    }
              ${
                date.type === DayTypeEnum.NOT_AVAILABLE
                  ? "pointer-events-none opacity-30 select-none"
                  : ""
              }
              
              mb-2 rounded-full p-2 md:p-3 flex items-center justify-center aspect-w-1 aspect-h-1`}
                  >
                    {date.date}
                  </button>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </Fragment>
  );
};

export default DateSelectionForm;

export const returnYearMonthString = (
  year: number,
  month: number,
  loc: LocalesEnum
) => {
  // TESTED
  const date = new Date(year, month);
  return toTitleCase(
    date.toLocaleString(loc, { year: "numeric", month: "long" })
  )
    .split(" ")
    .slice(0, loc === LocalesEnum.ru ? 2 : undefined)
    .join(" ");
};

export const getWeekdaysByLocale = (
  thirdWeek: DateType[],
  loc: LocalesEnum
) => {
  // TESTED
  const sampleWeek = thirdWeek;
  const res: string[] = [];
  sampleWeek.forEach((day) => {
    const date = new Date(day.year, day.month, day.date);
    const str = date.toLocaleString(loc, { weekday: "short" });
    res.push(toTitleCase(str));
  });
  return res;
};

export const generateMonth = (year: number, month: number) => {
  // TESTED
  const totalDays = daysInMonth(month, year);
  const days: DateType[] = [];
  // days are one-based
  for (let i = 1; i < totalDays + 1; i++) {
    const dayTimestamp = new Date(year, month, i);
    const available = !checkDayIsYesterday(new Date(), dayTimestamp);
    const weekday = dayTimestamp.getDay();
    days.push({
      date: i,
      month,
      year,
      weekday: (weekday + 6) % 7, // since .weekDay()'s 0 is Sunday,
      type: available ? DayTypeEnum.AVAILABLE : DayTypeEnum.NOT_AVAILABLE,
    });
  }
  // add empty entries for the first row
  // if the first day in the month is Saturday, here we unshift 5 empty entries before it
  if (days[0].weekday !== 0) {
    const upToWeekday = days[0].weekday;
    for (let i = 0; i < upToWeekday; i++) {
      days.unshift({
        date: null,
        month: null,
        year: null,
        weekday: upToWeekday - i - 1, // since .weekDay()'s 0 is Sunday,
        type: DayTypeEnum.NOT_AVAILABLE,
        // date: null,
        // weekday: upToWeekday - i,
        // calendarType: CalendarStatus.BUSY,
      });
    }
  }

  // divide the days into weeks by 7
  const perWeek = 7;
  const weeks: DateType[][] = days.reduce((resultArray, item, index) => {
    const chunkIndex = Math.floor(index / perWeek);
    if (!resultArray[chunkIndex]) {
      resultArray[chunkIndex] = []; // start a new chunk
    }
    resultArray[chunkIndex].push(item);
    return resultArray;
  }, []);

  return weeks;
};

export const daysInMonth = (month: number, year: number) => {
  // TESTED
  return new Date(year, month + 1, 0).getDate();
};

export const checkDayIsYesterday = (main: Date, toCheck: Date) => {
  // TESTED
  const mainDay = getDayInfo(main);
  const dayToCheck = getDayInfo(toCheck);
  const isYesterday =
    Number(new Date(dayToCheck.year, dayToCheck.month, dayToCheck.date)) <
    Number(new Date(mainDay.year, mainDay.month, mainDay.date));

  return isYesterday;
};

export const stampToYear = (t: Date) => {
  return t.getFullYear();
};
