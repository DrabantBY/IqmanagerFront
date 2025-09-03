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
  const { showAlertSuccess, showAlertError, showAlertInfo } = useShowAlert();

  const {
    data: transaction,
    isLoading: transactionLoading,
    error: transactionError,
  } = useGetOrderByTransactionIdQuery(transactionId ?? '', {
    skip: !transactionId || !hasPaymentAdded,
  });

  useEffect(() => {
    if (transactionError) {
      showAlertError('Не удалось получить статус транзакции');

      setHasCompleted(true);
      localStorage.removeItem('transactionId');
    }
    if (transaction) {
      if (transaction.paymentStatus === 'canceled') {
        showAlertInfo('Оплата не прошла, попробуйте ещё раз');

        setHasCompleted(true);
        localStorage.removeItem('transactionId');
      }
      if (transaction.paymentStatus === 'succeeded' && !hasCompleted) {
        showAlertSuccess('Оплата прошла успешно и передана исполнителю');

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
