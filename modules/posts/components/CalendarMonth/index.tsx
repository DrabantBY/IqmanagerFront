import type { ChangeEvent } from 'react';

import { memo, useState } from 'react';

import { WEEK_DAYS } from '@common/const';

import { formatDate } from '@common/utils';

import { CalendarDay } from '@posts/components';

import ArrowPrev from 'public/assets/redesigned/categories/arrow-prev.svg';
import ArrowNext from 'public/assets/redesigned/categories/arrow-next.svg';

import styles from './styles.module.scss';

type CalendarMonthPropsType = {
  name: string;
  date?: Date;
  header?: boolean;
};

export const CalendarMonth = memo(
  ({ name, date = new Date(), header = false }: CalendarMonthPropsType) => {
    const [currentDate, setCurrentDate] = useState<Date>(date);

    const setPrevMonth = () => {
      setCurrentDate(
        (prevDate) => new Date(prevDate.setMonth(prevDate.getMonth() - 1)),
      );
    };

    const setNextMonth = () => {
      setCurrentDate(
        (prevDate) => new Date(prevDate.setMonth(prevDate.getMonth() + 1)),
      );
    };

    const onChangeDay = (e: ChangeEvent<HTMLInputElement>) => {
      setCurrentDate(new Date(e.target.value));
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
            <button
              className={styles.calendarAction}
              type="button"
              onClick={setPrevMonth}
            >
              <ArrowPrev />
            </button>

            {formatDate(currentDate, 'month')}

            <button
              className={styles.calendarAction}
              type="button"
              onClick={setNextMonth}
            >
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
            const value = `${new Date(
              currentDate.getFullYear(),
              currentDate.getMonth(),
              i + 1,
            )}`;

            return (
              <CalendarDay
                key={value}
                label={i + 1}
                name={name}
                value={value}
                onChange={onChangeDay}
              />
            );
          })}
        </ul>
      </div>
    );
  },
);
