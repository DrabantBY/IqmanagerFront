import { memo } from 'react';

import { ORDER_STATUS_ENUM } from '@orders/enums';
import { SberPayBtn, TinkPayBtn } from '@orders/components';

import styles from './styles.module.scss';

type OrderControlsProps = {
  orderId: string | number;
  status: ORDER_STATUS_ENUM;
  price: number;
  deleteOrder: (id: string | number) => void;
  upsertOrder: (id: string | number, status: ORDER_STATUS_ENUM) => void;
};

export const OrderControls = memo(
  ({
    orderId,
    status,
    price,
    deleteOrder,
    upsertOrder,
  }: OrderControlsProps) => {
    return (
      <div className={styles.orderControls}>
        <button
          className={styles.orderControlDel}
          type="button"
          onClick={() => deleteOrder(orderId)}
        >
          удалить заказ
        </button>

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
