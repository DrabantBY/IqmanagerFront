import { memo, useEffect, useState } from 'react';

import { formatClock } from '@common/utils';
import { OrdersService } from '@orders/services';

import { useAppDispatch } from 'store/store';
import { incrementBasketToggle } from 'store/HeaderData/headerSlice';

import { OrderStatusEnum } from '../../../BasketPageContainer';

export const Clock = memo(
  ({ id, status }: { id: number; status: OrderStatusEnum }) => {
    const dispatch = useAppDispatch();

    const [time, setTime] = useState(
      status === OrderStatusEnum.WAITING_PERFORMER ||
        status === OrderStatusEnum.WAITING_PAYMENT ||
        status === OrderStatusEnum.ADVANCE_PAID
        ? 60000
        : 0,
    );

    const deleteOrder = async () => {
      const res = await OrdersService.deleteList([id]);

      if (res.ok) {
        dispatch(incrementBasketToggle());
      }

      console.error(res.status, res.statusText);
    };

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
        return;
      }
    }, [deleteOrder, time]);

    return <p>{time === 0 ? 'Время истекло' : formatClock(new Date(time))}</p>;
  },
);
