import { useRouter } from 'next/router';
import { memo } from 'react';
import { TbankService } from '@tbank/services';

import styles from './styles.module.scss';

type TbankBtnPropsType = {
  orderId: string | number;
  disabled?: boolean;
};

export const TbankBtn = memo(
  ({ orderId, disabled = false }: TbankBtnPropsType) => {
    const router = useRouter();

    const onClick = async () => {
      const { paymentUrl, errorCode } = await TbankService.openPayment(orderId);

      if (paymentUrl) {
        localStorage.setItem(`${orderId}`, paymentUrl);
        router.push(paymentUrl);
        return;
      }

      const paymentLink = localStorage.getItem(`${orderId}`);

      if (errorCode === '8' && paymentLink) {
        router.push(paymentLink);
      }
    };

    return (
      <button
        className={styles.tbankBtn}
        type="button"
        onClick={onClick}
        disabled={disabled}
      >
        Оплатить картой
      </button>
    );
  },
);
