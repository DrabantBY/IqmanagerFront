import type { ChangeEvent } from 'react';
import { memo } from 'react';

import styles from './styles.module.scss';

type DayProps = {
  label: number;
  name: string;
  value: number;
  defaultChecked: boolean;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
};

export const Day = memo(({ label, ...other }: DayProps) => {
  return (
    <li className={styles.day}>
      <label className={styles.label}>
        {label}
        <input type="radio" {...other} />
      </label>
    </li>
  );
});
