import { memo } from 'react';

import { formatClock } from '@common/utils';

import { useClockState } from '@orders/hooks';

import styles from './styles.module.scss';

type OrderClockProps = {
  date: number;
};

export const OrderClock = memo(({ date }: OrderClockProps) => {
  const time = useClockState(date);

  return time <= 0 ? null : (
    <span className={styles.orderClock}>{formatClock(new Date(time))}</span>
  );
});
