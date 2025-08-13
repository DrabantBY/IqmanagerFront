import Image from 'next/image';

import { memo } from 'react';

import styles from './styles.module.scss';

type SberPayBtnPropsType = {
  onClick: () => void;
  disabled?: boolean;
};

export const SberBtn = memo(
  ({ onClick, disabled = false }: SberPayBtnPropsType) => {
    return (
      <button
        className={styles.sberBtn}
        type="button"
        onClick={onClick}
        disabled={disabled}
      >
        <Image
          className={styles.sberImage}
          src="/assets/redesigned/sberPay/SberPay.svg"
          alt="sber payment picture"
          fill
          sizes="250px"
        />
      </button>
    );
  },
);
