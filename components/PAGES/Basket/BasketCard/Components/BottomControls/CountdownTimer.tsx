import React, { useCallback, useEffect, useState } from 'react';
import { useDeleteOrderByBasketItemIdMutation } from '../../../../../../store/api/iqmApi';
import { incrementBasketToggle } from '../../../../../../store/HeaderData/headerSlice';
import { IBasketItem, OrderStatusEnum } from '../../../BasketPageContainer';
import {
  addMilliseconds,
  differenceInHours,
  formatTimeLeft,
  toValidDate,
} from '../model/libs/formatTime';
import { getAutoRejectTime, getCancelTime } from '../model/libs/getIntervals';
import { TimerManager } from './TimerSingleton';
import { useAppDispatch } from '../../../../../../store/store';

const CountdownTimer = ({ basketItem }: { basketItem: IBasketItem }) => {
  console.log('basketItem', basketItem)
  const dispatch = useAppDispatch();
  const [deleteOrder] = useDeleteOrderByBasketItemIdMutation();
  const [timeLeft, setTimeLeft] = useState<number | null>(null);
  const timerManager = TimerManager.getInstance();

  const handleOrderDeletion = useCallback(async () => {
    try {
      const res = await deleteOrder({
        data: [basketItem.id],
        autoReject: true,
      }).unwrap();
      if (res === 'Successfully') {
        dispatch(incrementBasketToggle());
      }
    } catch {
      console.error('Ошибка при удалении заказа');
    }
  }, [deleteOrder, dispatch, basketItem.id]);

  useEffect(() => {
    const orderDate = toValidDate(basketItem.dateOrder);
    const eventDate = toValidDate(basketItem.dateEvent);
    
    const hoursUntilEvent = differenceInHours(orderDate, eventDate);

    let timeUntilAction = 0;
    if (basketItem.status === OrderStatusEnum.WAITING_PERFORMER) {
      timeUntilAction = getAutoRejectTime(hoursUntilEvent);
    } else if (
      basketItem.status === OrderStatusEnum.WAITING_PAYMENT ||
      basketItem.status === OrderStatusEnum.ADVANCE_PAID
    ) {
      timeUntilAction = getCancelTime(hoursUntilEvent);
    }

    if (timeUntilAction === 0) {
      setTimeLeft(0);
      handleOrderDeletion();
      return;
    }

    const timerEnd = addMilliseconds(orderDate, timeUntilAction);
    const duration = timerEnd.getTime() - new Date().getTime();

    const timer = timerManager.getTimer(basketItem.id);

    const updateTime = (remainingTime: number) => setTimeLeft(remainingTime);

    timer.subscribe(updateTime);
    timer.startTimer(duration, handleOrderDeletion);

    return () => {
      timer.unsubscribe(updateTime);
      timerManager.clearTimer(basketItem.id);
    };
  }, [basketItem, handleOrderDeletion, timerManager]);

  return (
    <>
      {timeLeft !== null ? (
        <p>{timeLeft > 0 ? formatTimeLeft(timeLeft) : 'Время истекло'}</p>
      ) : (
        <p>Загрузка таймера...</p>
      )}
    </>
  );
};

export default CountdownTimer;

// const CountdownTimer = ({ basketItem }: { basketItem: IBasketItem }) => {
//   const dispatch = useDispatch();
//   const [deleteOrder] = useDeleteOrderByBasketItemIdMutation();
//   const [timeLeft, setTimeLeft] = useState(null);
//   const hasBeenDeleted = useRef(null);
//   const intervalRef = useRef<NodeJS.Timeout | null>(null);

//   const handleOrderDeletion = useCallback(async () => {
//     if (hasBeenDeleted.current) return;
//     hasBeenDeleted.current = true;
//       try {
//         const res = await deleteOrder({data: [basketItem.id], autoReject: true}).unwrap();
//         if (res === 'Successfully') {
//           dispatch(incrementBasketToggle());
//         }
//       } catch {
//         console.log('Ошибка при удалении заказа');
//       }

//   }, [deleteOrder, dispatch, basketItem.id]);

//   useEffect(() => {
//     const orderDate = new Date(basketItem.dateOrder * 1000);
//     const eventDate = new Date(basketItem.dateEvent * 1000);
//     const hoursUntilEvent = differenceInHours(orderDate, eventDate);

//     let timeUntilAction = 0;
//     if (basketItem.status === OrderStatusEnum.WAITING_PERFORMER) {
//       timeUntilAction = getAutoRejectTime(hoursUntilEvent);
//     } else if (
//       basketItem.status === OrderStatusEnum.WAITING_PAYMENT ||
//       basketItem.status === OrderStatusEnum.ADVANCE_PAID
//     ) {
//       timeUntilAction = getCancelTime(hoursUntilEvent);
//     }

//     if (timeUntilAction === 0) {
//       setTimeLeft(0);
//       handleOrderDeletion();
//       return;
//     }
//     const timerEnd = addMilliseconds(orderDate, timeUntilAction);

//     const updateTimer = () => {
//       const remainingTime = timerEnd.getTime() - new Date().getTime();
//       if (remainingTime <= 0) {
//         clearInterval(intervalRef.current!);
//         intervalRef.current = null;
//         setTimeLeft(0);
//         handleOrderDeletion();
//         return
//       } else {
//         setTimeLeft(remainingTime);
//       }
//     };

//     updateTimer();
//     intervalRef.current = setInterval(updateTimer, 1000);

//     return () => {
//       if (intervalRef.current) {
//         clearInterval(intervalRef.current);
//         intervalRef.current = null;
//       }
//     };
//   }, [basketItem, handleOrderDeletion]);

//   return (
//     <>
//       {timeLeft !== null ? (
//         <p>{timeLeft > 0 ? formatTimeLeft(timeLeft) : 'Время истекло'}</p>
//       ) : (
//         <p>Загрузка таймера...</p>
//       )}
//     </>
//   );
// };

// export default CountdownTimer;
