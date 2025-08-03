import { memo, useEffect, useState } from 'react';

import { CLOCK_TIME } from '@common/const';
import { OrdersService } from '@orders/services';
import { useCallbackRef } from '@common/hooks';
import { formatClock } from '@common/utils';

import { useAppDispatch } from 'store/store';
import { incrementBasketToggle } from 'store/HeaderData/headerSlice';

import { OrderStatusEnum } from '../../../BasketPageContainer';

import styles from './styles.module.scss';

type ClockPropsType = {
  id: number;
  status: OrderStatusEnum;
  dateReject?: number;
};

export const Clock = memo(({ id, status, dateReject }: ClockPropsType) => {
  const dispatch = useAppDispatch();
  const duration = dateReject ? dateReject - Date.now() : CLOCK_TIME;

  const [time, setTime] = useState(
    status === OrderStatusEnum.WAITING_PERFORMER ||
      status === OrderStatusEnum.WAITING_PAYMENT ||
      status === OrderStatusEnum.ADVANCE_PAID
      ? Math.max(0, duration)
      : 0,
  );

  const deleteOrder = useCallbackRef(async () => {
    const res = await OrdersService.deleteList([id]);

    if (res.ok) {
      dispatch(incrementBasketToggle());
      return;
    }

    console.error(res.status, res.statusText);
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTime((prevTime) => prevTime - 1000);
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, []);

  useEffect(() => {
    if (time === 0) {
      deleteOrder();
    }
  }, [deleteOrder, time]);

  return (
    <p className={styles.clock}>
      {time === 0 ? 'Время истекло' : formatClock(new Date(time))}
    </p>
  );
});
