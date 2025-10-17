import type { OrderType } from '@orders/types';

import { useEffect, useState } from 'react';

import { OrderService } from '@orders/services';

export const useOrderState = (query: OrderType.QueryParams) => {
  const [orders, setOrders] = useState<OrderType.List>({ basket: [], size: 0 });

  useEffect(() => {
    OrderService.loadList(query).then(setOrders).catch(console.error);
  }, [query]);

  return orders;
};
