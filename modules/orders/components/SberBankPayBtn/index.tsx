import { memo } from 'react';

import SbIcon from 'public/assets/svg/sber.svg';

import styles from './styles.module.scss';

type SberBankPayBtnProps = {
  orderId: string | number;
};

export const SberBankPayBtn = memo(({ orderId }: SberBankPayBtnProps) => {
  return (
    <button className={styles.sbBtn} type="button" onClick={() => {}}>
      оплата <SbIcon width={43} height={16} />
    </button>
  );
});
