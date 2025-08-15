import Link from 'next/link';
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
    const paymentLink = localStorage.getItem(`${orderId}`);

    if (paymentLink) {
      return (
        <Link className={styles.tbankBtn} href={paymentLink}>
          Оплатить картой
        </Link>
      );
    }

    const router = useRouter();

    const onClick = async () => {
      const { paymentUrl } = await TbankService.openPayment(orderId);
      localStorage.setItem(`${orderId}`, paymentUrl);
      router.push(paymentUrl);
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
