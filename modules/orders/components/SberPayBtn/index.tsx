import { memo } from 'react';

import { API } from '@common/const';
import { useShowAlert } from '@common/hooks';

import { OrderService } from '@orders/services';

import SberIcon from 'public/assets/svg/sber.svg';

import styles from './styles.module.scss';

type SberPayBtnProps = {
  orderNumber: string | number;
  amount: number;
};

export const SberPayBtn = memo((props: SberPayBtnProps) => {
  const { showAlertError } = useShowAlert();

  const initPayment = async () => {
    try {
      await OrderService.initSberPay({
        ...props,
        returnUrl: `${API.BASE()}:3000/orders?orderNumber=${props.orderNumber}`,
        features: 'FORCE_SSL',
      });
    } catch {
      showAlertError('ошибка проведения оплаты');
    }
  };

  return (
    <button className={styles.sbBtn} type="button" onClick={initPayment}>
      оплата <SberIcon width={43} height={16} />
    </button>
  );
});
