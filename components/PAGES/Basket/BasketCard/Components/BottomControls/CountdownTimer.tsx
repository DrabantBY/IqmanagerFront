import React, { useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useDeleteOrderByBasketItemIdMutation } from '../../../../../../store/api/iqmApi';
import { incrementBasketToggle } from '../../../../../../store/HeaderData/headerSlice';
import { IBasketItem, OrderStatusEnum } from '../../../BasketPageContainer';
import { addMilliseconds, differenceInHours, formatTimeLeft } from '../model/libs/formatTime';
import { getAutoRejectTime, getCancelTime } from '../model/libs/getIntervals';

const CountdownTimer = ({ basketItem }: { basketItem: IBasketItem }) => {
  const dispatch = useDispatch();
  const [deleteOrder] = useDeleteOrderByBasketItemIdMutation();
  const [timeLeft, setTimeLeft] = useState(null);
  const hasBeenDeleted = useRef(null);
  const [isDeleted, setIsDeleted] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const handleOrderDeletion = async () => {
      if (hasBeenDeleted.current) return;
      try {
        hasBeenDeleted.current = true;
        const res = await deleteOrder({data: [basketItem.id], autoReject: true}).unwrap();
        if (res === 'Successfully') {
          dispatch(incrementBasketToggle());
        }
      } catch {
        console.log('Ошибка при удалении заказа');
      }
    
  };

  useEffect(() => {
    const orderDate = new Date(basketItem.dateOrder * 1000);
    const eventDate = new Date(basketItem.dateEvent * 1000);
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

    // const intervalId = setInterval(() => {
    //   const remainingTime = timerEnd.getTime() - new Date().getTime();
    //   if (remainingTime <= 0) {
    //     clearInterval(intervalId);
    //     setTimeLeft(0);
    //     handleOrderDeletion();
    //   } else {
    //     setTimeLeft(remainingTime);
    //   }
    // }, 1000);

    // return () => clearInterval(intervalId);

    const updateTimer = () => {
      const remainingTime = timerEnd.getTime() - new Date().getTime();
      if (remainingTime <= 0) {
        clearInterval(intervalRef.current!);
        intervalRef.current = null;
        setTimeLeft(0);
        handleOrderDeletion();
        return
      } else {
        setTimeLeft(remainingTime);
      }
    };

    updateTimer();
    intervalRef.current = setInterval(updateTimer, 1000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [basketItem]);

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
