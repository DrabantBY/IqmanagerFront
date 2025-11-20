import { memo } from 'react';

import { ORDER_STATUS_ENUM } from '@orders/enums';
import { SberPayBtn, TinkPayBtn } from '@orders/components';

import styles from './styles.module.scss';

type OrderControlsProps = {
  orderId: string | number;
  status: ORDER_STATUS_ENUM;
  price: number;
};

export const OrderControls = memo(
  ({ orderId, status, price }: OrderControlsProps) => {
    return (
      <div className={styles.orderControls}>
        {status === ORDER_STATUS_ENUM.PAYMENT ? (
          <div className={styles.orderControl}>
            <TinkPayBtn orderId={orderId} />
            <SberPayBtn orderNumber={orderId} amount={price * 100} />
          </div>
        ) : null}
      </div>
    );
  },
);
