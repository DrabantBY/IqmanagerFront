import type { OrderType } from '@orders/types';

import { useEffect, useState } from 'react';

import { OrderService } from '@orders/services';

export const useOrderState = (query: OrderType.QueryParams) => {
  const [orders, setOrders] = useState<OrderType.Data[]>([]);

  useEffect(() => {
    OrderService.loadList(query)
      .then(({ basket }) => setOrders(basket))
      .catch(console.error);
  }, []);

  return { orders };
};
