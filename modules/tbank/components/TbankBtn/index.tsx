import Image from 'next/image';
import { memo } from 'react';
import { useRouter } from 'next/router';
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
      const { paymentUrl } = await TbankService.openPayment(orderId);
      router.push(paymentUrl);
    };

    return (
      <button
        className={styles.tbankBtn}
        type="button"
        onClick={onClick}
        disabled={disabled}
      >
        <Image
          className={styles.tbankImage}
          src="/assets/redesigned/tbank/tbank_btn.svg"
          alt="tbank payment picture"
          fill
          sizes="250px"
        />
      </button>
    );
  },
);
