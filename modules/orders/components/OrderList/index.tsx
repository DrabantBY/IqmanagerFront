import type { OrderType } from '@orders/types';

import { DEFAULT_QUANTITY } from '@common/const';
import { NoData, Pagination } from '@common/components';

import { OrderCard } from '@orders/components';
import { useOrderState } from '@orders/hooks';

import styles from './styles.module.scss';

type OrderListProps = {
  query: OrderType.QueryParams;
};

export const OrderList = ({ query }: OrderListProps) => {
  const { orders, ...callbacks } = useOrderState(query);

  return orders.size === 0 ? (
    <NoData />
  ) : (
    <>
      <ul className={styles.orderList}>
        {orders.basket.map((order) => (
          <OrderCard key={order.id} order={order} {...callbacks} />
        ))}
      </ul>
      <Pagination
        pathname="/orders"
        query={query}
        length={Math.ceil(orders.size / DEFAULT_QUANTITY)}
      />
    </>
  );
};
