import type { OrderType } from '@orders/types';

import { memo } from 'react';

import styles from './styles.module.scss';

type OrderCardProps = {
  order: OrderType.Data;
};

export const OrderCard = memo(({ order }: OrderCardProps) => {
  return (
    <li>
      <div>
        <h3>{order.name}</h3>
      </div>

      <div></div>
    </li>
  );
});
