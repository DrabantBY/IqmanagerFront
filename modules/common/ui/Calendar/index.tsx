import { memo, useState, useEffect } from 'react';

import { WEEK_DAYS } from '@common/const';
import { formatDate } from '@common/utils';

import { Day } from './Day';

import ArrowPrev from 'public/assets/svg/arrow-prev.svg';
import ArrowNext from 'public/assets/svg/arrow-next.svg';

import styles from './styles.module.scss';

type CalendarProps = {
  name: string;
  date: Date;
  header?: boolean;
};

export const Calendar = memo(
  ({ name, date, header = false }: CalendarProps) => {
    const [currentDate, setCurrentDate] = useState<Date>(date);

    useEffect(() => {
      setCurrentDate(date);
    }, [date]);

    const setPrevMonth = () => {
      setCurrentDate(
        (prevDate) =>
          new Date(
            prevDate.getFullYear(),
            prevDate.getMonth() - 1,
            prevDate.getDate(),
          ),
      );
    };

    const setNextMonth = () => {
      setCurrentDate(
        (prevDate) =>
          new Date(
            prevDate.getFullYear(),
            prevDate.getMonth() + 1,
            prevDate.getDate(),
          ),
      );
    };

    const amountDays = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth() + 1,
      0,
    ).getDate();

    const firstWeekIndex = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth(),
      1,
    ).getDay();

    return (
      <div className={styles.calendarShell}>
        {!header ? null : (
          <div className={styles.calendarHeader}>
            <button type="button" onClick={setPrevMonth}>
              <ArrowPrev />
            </button>

            {formatDate(currentDate, 'month')}

            <button type="button" onClick={setNextMonth}>
              <ArrowNext />
            </button>

            {formatDate(currentDate, 'year')}
          </div>
        )}

        <ul className={styles.calendarWeekDays}>
          {WEEK_DAYS.map((day) => (
            <li key={day}>{day}</li>
          ))}
        </ul>

        <ul className={styles.calendarMonthDays}>
          {Array.from(
            { length: !firstWeekIndex ? 6 : firstWeekIndex - 1 },
            (_, i) => (
              <li key={i + amountDays}></li>
            ),
          )}

          {Array.from({ length: amountDays }, (_, i) => {
            const value = new Date(
              currentDate.getFullYear(),
              currentDate.getMonth(),
              i + 1,
              12,
              0,
              0,
            ).toISOString();

            const current = new Date(
              date.getFullYear(),
              date.getMonth(),
              date.getDate(),
              12,
              0,
              0,
            ).toISOString();

            return (
              <Day
                key={value}
                label={i + 1}
                name={name}
                value={value}
                defaultChecked={value === current}
              />
            );
          })}
        </ul>
      </div>
    );
  },
);
