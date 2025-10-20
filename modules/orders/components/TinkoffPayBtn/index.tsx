import { useRouter } from 'next/router';

import { memo } from 'react';

import { OrderService } from '@orders/services';

import styles from './styles.module.scss';

type TinkoffPayBtnProps = {
  orderId: string | number;
};

export const TinkoffPayBtn = memo(({ orderId }: TinkoffPayBtnProps) => {
  const { push } = useRouter();

  const onClick = async () => {
    const paymentLink = localStorage.getItem(`${orderId}`);

    if (paymentLink) {
      push(paymentLink);
      return;
    }

    const { paymentUrl } = await OrderService.payTinkoff(orderId);

    if (paymentUrl) {
      localStorage.setItem(`${orderId}`, paymentUrl);
      push(paymentUrl);
    }
  };

  return (
    <button className={styles.tinkoffBtn} type="button" onClick={onClick}>
      Оплата картой
    </button>
  );
});
