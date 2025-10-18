import { memo } from 'react';

import { ORDER_STATUS_ENUM } from '@orders/enums';

import styles from './styles.module.scss';

type OrderControlsProps = {
  orderId: string | number;
  status: ORDER_STATUS_ENUM;
  deleteOrder: (id: string | number) => void;
  approveOrder: (id: string | number, status: ORDER_STATUS_ENUM) => void;
  upsertOrder: (id: string | number, status: ORDER_STATUS_ENUM) => void;
};

export const OrderControls = memo(
  ({
    orderId,
    status,
    deleteOrder,
    approveOrder,
    upsertOrder,
  }: OrderControlsProps) => {
    return (
      <div className={styles.orderControls}>
        {status === ORDER_STATUS_ENUM.USER ? (
          <>
            <button
              className={styles.orderControlAdd}
              type="button"
              onClick={() => approveOrder(orderId, ORDER_STATUS_ENUM.PERFORMER)}
            >
              подтвердить заказ
            </button>
            <button
              className={styles.orderControlDel}
              type="button"
              onClick={() => deleteOrder(orderId)}
            >
              отклонить заказ
            </button>
          </>
        ) : null}
      </div>
    );
  },
);
