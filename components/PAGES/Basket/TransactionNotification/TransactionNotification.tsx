import { FC, useEffect, useState } from 'react';
import { useGetOrderByTransactionIdQuery } from '../../../../store/api/iqmApi';

import { LoaderMain } from '../../../UI/Loaders/LoaderMain';
import { useAppDispatch } from '../../../../store/store';
import { useShowAlert } from '@common/hooks';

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
  const showAlert = useShowAlert();

  const {
    data: transaction,
    isLoading: transactionLoading,
    error: transactionError,
  } = useGetOrderByTransactionIdQuery(transactionId ?? '', {
    skip: !transactionId || !hasPaymentAdded,
  });

  useEffect(() => {
    if (transactionError) {
      showAlert({
        message: 'Не удалось получить статус транзакции',
        type: 'ERROR',
        delay: 8000,
      });

      setHasCompleted(true);
      localStorage.removeItem('transactionId');
    }
    if (transaction) {
      if (transaction.paymentStatus === 'canceled') {
        showAlert({
          message: 'Оплата не прошла, попробуйте ещё раз',
          type: 'INFO',
          delay: 8000,
        });

        setHasCompleted(true);
        localStorage.removeItem('transactionId');
      }
      if (transaction.paymentStatus === 'succeeded' && !hasCompleted) {
        showAlert({
          message: 'Оплата прошла успешно и передана исполнителю',
          type: 'SUCCESS',
          delay: 8000,
        });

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
