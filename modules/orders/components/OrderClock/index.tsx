import type { ORDER_STATUS_ENUM } from '@orders/enums';

import { memo, useEffect, useState } from 'react';

import { formatClock } from '@common/utils';

import { OrderService } from '@orders/services';

import styles from './styles.module.scss';

type OrderClockProps = {
  orderId: string | number;
  status: ORDER_STATUS_ENUM;
  date: number;
  callback: (id: string | number) => void;
};

export const OrderClock = memo(
  ({ orderId, date, callback }: OrderClockProps) => {
    const [time, setTime] = useState(() => Math.max(0, date - Date.now()));

    useEffect(() => {
      if (time <= 0) return;

      const timer = setInterval(() => {
        setTime((prevTime) => prevTime - 1000);
      }, 1000);

      return () => clearInterval(timer);
    }, []);

    useEffect(() => {
      if (time > 0) {
        return;
      }

      callback(orderId);
    }, [time, orderId]);

    return time <= 0 ? null : (
      <span className={styles.orderClock}>{formatClock(new Date(time))}</span>
    );
  },
);
