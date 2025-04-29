import { FC, useEffect, useState } from 'react';
import { useGetOrderByTransactionIdQuery } from '../../../../store/api/iqmApi';
import { addNotification } from '../../../../store/Notifications/notificationsSlice';
import { LoaderMain } from '../../../UI/Loaders/LoaderMain';
import { useAppDispatch } from '../../../../store/store';

interface Props {
  hasPaymentAdded: boolean;
  onComplete?: () => void;
}

const TransactionNotification: FC<Props> = ({
  hasPaymentAdded,
  onComplete,
}) => {
  const transactionId = localStorage.getItem('transactionId');
  const [hasCompleted, setHasCompleted] = useState(false);
  const dispatch = useAppDispatch();

  const {
    data: transaction,
    isLoading: transactionLoading,
    error: transactionError,
  } = useGetOrderByTransactionIdQuery(transactionId ?? '', {
    skip: !transactionId || !hasPaymentAdded,
  });

  useEffect(() => {
    if (transactionError) {
      dispatch(
        addNotification({
          message: 'Не удалось получить статус транзакции',
          styles: 'ERROR',
        }),
      );
      setHasCompleted(true);
      localStorage.removeItem('transactionId');
    }
    if (transaction) {
      if (transaction.paymentStatus === 'canceled') {
        dispatch(
          addNotification({
            message: 'Оплата не прошла, попробуйте ещё раз',
            styles: 'INFO',
          }),
        );
        setHasCompleted(true);
        localStorage.removeItem('transactionId');
      }
      if (transaction.paymentStatus === 'succeeded' && !hasCompleted) {
        dispatch(
          addNotification({
            message: 'Оплата прошла успешно и передана исполнителю',
            styles: 'SUCCESS',
          }),
        );
        localStorage.removeItem('transactionId');
        setHasCompleted(true);
        if (onComplete) {
          onComplete();
        }
      }
    }
  }, [transactionError, transaction, hasCompleted, onComplete, dispatch]);

  if (transactionLoading) {
    return <LoaderMain />;
  }

  return null;
};

export default TransactionNotification;
