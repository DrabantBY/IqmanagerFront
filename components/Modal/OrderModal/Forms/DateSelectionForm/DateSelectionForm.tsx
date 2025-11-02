import { useField } from 'formik';
import { Fragment } from 'react';
import { toTitleCase } from '../../../../../utils/strings/toTitleCase';
import { LocalesEnum } from '../../../LanguageAndLocation/LanguageSelection';
import { FormikStepProps } from '../../../Formik/FormikStepComponent';
import clsx from 'clsx';
import ArrowLeftIcon from 'public/assets/svg/arrow-prev.svg';
import ArrowRightIcon from 'public/assets/svg/arrow-next.svg';
import { useGetCalendarDataByIdQuery } from '../../../../../store/api/iqmApi';
import { useSelector } from 'react-redux';
import { AppState } from '../../../../../store/store';
import { CalendarStatusEnum } from '../TimeSelectionForm/TimeSelectionForm';
import { useRouter } from 'next/router';
import { DateType, DayTypeEnum, getDayInfo } from '../../util/helpers';

const DateSelectionForm = ({
  name,
}: FormikStepProps & {
  name: string;
}) => {
  const selectedEventId = useSelector(
    (state: AppState) => state.selectedEvent.id,
  );

  const { data: calendarDataByPostId } = useGetCalendarDataByIdQuery(
    selectedEventId ?? 0,
    {
      skip: !selectedEventId,
    },
  );

  // const isPerformerBusy = (date: DateType) => {
  //   const selectedDate = new Date(
  //     date.year,
  //     date.month,
  //     date.date,
  //   );

  //   const dayOffDates = calendarDataByPostId?.filter(
  //     (date) => {
  //       const beginDate = new Date(date.beginDate * 1000).getTime();
  //       const endDate = new Date(date.endDate * 1000).getTime();
  //       const dayOff = beginDate === endDate;

  //       // TO DO CHECK STATUS BUSY?
  //       return date.status === CalendarStatusEnum.DAY_OFF && dayOff;
  //     }).map((date) => new Date(date.beginDate * 1000).getTime());
  //   return dayOffDates?.includes(selectedDate.getTime());
  // };

  const isPerformerBusy = (date: DateType) => {
    if (date.date === null || date.month === null || date.year === null)
      return false;
    const selectedDate = new Date(date.year, date.month, date.date);
    const selectedDateString = selectedDate.toISOString().split('T')[0];

    const dayOffDates = calendarDataByPostId
      ?.filter((date) => {
        const beginDate = new Date(date.beginDate);
        const endDate = new Date(date.endDate);
        const dayOff = beginDate.getTime() === endDate.getTime();
        return date.status === CalendarStatusEnum.DAY_OFF && dayOff;
      })
      .map((date) => {
        const dayOffDate = new Date(date.beginDate);
        return dayOffDate.toISOString().split('T')[0];
      });

    return dayOffDates?.includes(selectedDateString);
  };

  const handleSelectDay = (date) => {
    helpers.setValue({
      year: date.year,
      date: date.date,
      month: date.month,
    });
  };
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [value, _, helpers] = useField(name);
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
    <Fragment key={'Date Selection Form'}>
      <div
        id="CALENDAR"
        className="w-full bg-iqPurple rounded-iqXS py-4 px-6 mb-6"
      >
        <div className="flex w-full justify-between items-center mb-5">
          <ArrowLeftIcon
            strokeWidth={4}
            onClick={goMonthBack}
            className={clsx(
              {
                'opacity-50 pointer-events-none':
                  value.value.year === today.year &&
                  value.value.month === today.month,
                'opacity-100 pointer-events-auto cursor-pointer hover:stroke-iqDarkGradientColor transition-colors duration-200':
                  !(
                    value.value.year === today.year &&
                    value.value.month === today.month
                  ),
              },
              'h-[20px] w-[26px] stroke-iqGradientColor',
            )}
          />
          {/* </span> */}
          <div className="boldText text-white">
            {returnYearMonthString(
              value.value.year,
              value.value.month,
              locale as LocalesEnum,
            )}
          </div>
          <ArrowRightIcon
            onClick={goMonthForward}
            strokeWidth={4}
            className={clsx(
              'h-[20px] w-[26px] stroke-iqGradientColor cursor-pointer hover:stroke-iqDarkGradientColor transition-colors duration-200',
            )}
          />
          {/* </span> */}
        </div>
        {/* WEEKDAY NAMES */}
        <div className="grid grid-cols-7">
          {getWeekdaysByLocale(month[2], locale as LocalesEnum).map(
            (weekday) => (
              <span
                key={`weekday-name-${weekday}`}
                className="overflow-hidden text text-center textGradient"
              >
                {weekday}
              </span>
            ),
          )}
        </div>
        <div className="mt-5">
          {month.map((week, index) => (
            <div key={`week-${index}`} className="grid grid-cols-7">
              {week.map((date, index) => {
                const isSelected =
                  date.year !== null &&
                  date.month !== null &&
                  date.date !== null &&
                  date.year === value.value.year &&
                  date.month === value.value.month &&
                  date.date === value.value.date;

                return (
                  <div
                    className="flex items-center justify-center"
                    key={`calendar-date-val-${date.date}-${index}`}
                  >
                    <button
                      type="button"
                      disabled={
                        date.date === null ||
                        date.type === DayTypeEnum.NOT_AVAILABLE ||
                        isPerformerBusy(date)
                      }
                      onClick={() => handleSelectDay(date)}
                      className={clsx(
                        {
                          'pointer-events-none opacity-50 select-none bg-iqDarkGray':
                            date.date === null ||
                            date.type === DayTypeEnum.NOT_AVAILABLE ||
                            isPerformerBusy(date),
                          'opacity-0 hidden select-none': date.date === null,
                          'cursor-pointer': date.date !== null,
                          'bg-iqGradient text-white font-medium hover:bg-iqDarkGradientColor transition-colors duration-200':
                            date.date !== null && isSelected,
                          'bg-transparent hover:bg-iqGradient transition-colors duration-200 text-white':
                            date.date !== null && !isSelected,
                        },
                        'shrink-0 h-9 w-9 transition-colors select-none mb-2 rounded-full p-2 md:p-3 flex items-center justify-center aspect-w-1 aspect-h-1',
                      )}
                    >
                      {date.date}
                    </button>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </Fragment>
  );
};

export default DateSelectionForm;

export const returnYearMonthString = (
  year: number,
  month: number,
  loc: LocalesEnum,
) => {
  // TESTED
  const date = new Date(year, month);
  return toTitleCase(
    date.toLocaleString(loc, { year: 'numeric', month: 'long' }),
  )
    .split(' ')
    .slice(0, loc === LocalesEnum.ru ? 2 : undefined)
    .join(' ');
};

export const getWeekdaysByLocale = (
  thirdWeek: DateType[],
  loc: LocalesEnum,
) => {
  const res: string[] = [];

  thirdWeek.forEach((day) => {
    if (day.year !== null && day.month !== null && day.date !== null) {
      const date = new Date(day.year, day.month, day.date);
      const str = date.toLocaleString(loc, { weekday: 'short' });
      res.push(toTitleCase(str));
    } else {
      res.push('');
    }
  });

  return res;
};

export const generateMonth = (year: number, month: number): DateType[][] => {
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
      });
    }
  }

  // divide the days into weeks by 7
  const perWeek = 7;
  const weeks: DateType[][] = days.reduce<DateType[][]>(
    (resultArray, item, index) => {
      const chunkIndex = Math.floor(index / perWeek);
      if (!resultArray[chunkIndex]) {
        resultArray[chunkIndex] = [];
      }
      resultArray[chunkIndex].push(item);
      return resultArray;
    },
    [],
  );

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
