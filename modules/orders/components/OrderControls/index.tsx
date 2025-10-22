import { memo } from 'react';

import { ORDER_STATUS_ENUM } from '@orders/enums';
import { SberBankPayBtn, TinkoffPayBtn } from '@orders/components';

import styles from './styles.module.scss';

type OrderControlsProps = {
  orderId: string | number;
  status: ORDER_STATUS_ENUM;
  deleteOrder: (id: string | number) => void;
  upsertOrder: (id: string | number, status: ORDER_STATUS_ENUM) => void;
};

export const OrderControls = memo(
  ({ orderId, status, deleteOrder, upsertOrder }: OrderControlsProps) => {
    return (
      <div className={styles.orderControls}>
        {status === ORDER_STATUS_ENUM.PAYMENT ? (
          <>
            <TinkoffPayBtn orderId={orderId} />
            <SberBankPayBtn orderId={orderId} />
          </>
        ) : null}

        <button
          className={styles.orderControlDel}
          type="button"
          onClick={() => deleteOrder(orderId)}
        >
          удалить заказ
        </button>
      </div>
    );
  },
);
