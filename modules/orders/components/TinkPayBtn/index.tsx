import { useRouter } from 'next/router';

import { memo } from 'react';

import { OrderService } from '@orders/services';

import styles from './styles.module.scss';

type TinkPayBtnProps = {
  orderId: string | number;
};

export const TinkPayBtn = memo(({ orderId }: TinkPayBtnProps) => {
  const { push } = useRouter();

  const onClick = async () => {
    const { paymentUrl } = await OrderService.initTinkPay(orderId);

    if (paymentUrl) {
      push(paymentUrl);
    }
  };

  return (
    <button className={styles.tinkBtn} type="button" onClick={onClick}>
      оплата картой
    </button>
  );
});
