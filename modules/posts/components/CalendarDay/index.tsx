import type { ChangeEvent } from 'react';

import { memo } from 'react';

import styles from './styles.module.scss';

type CalendarDayPropsType = {
  label: number;
  name: string;
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  checked: boolean;
};

export const CalendarDay = memo(({ label, ...other }: CalendarDayPropsType) => {
  return (
    <li className={styles.calendarDay}>
      <label className={styles.calendarLabel}>
        {label}
        <input type="radio" {...other} />
      </label>
    </li>
  );
});
