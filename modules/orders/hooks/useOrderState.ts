import type { OrderType } from '@orders/types';
import type { ORDER_STATUS_ENUM } from '@orders/enums';

import { useCallback, useEffect, useState } from 'react';

import { ALERT_MESSAGES } from '@common/const';
import { useShowAlert } from '@common/hooks';

import { OrderService } from '@orders/services';

export const useOrderState = (query: OrderType.QueryParams) => {
  const { showAlertSuccess, showAlertError } = useShowAlert();

  const [orders, setOrders] = useState<OrderType.List>({ basket: [], size: 0 });

  useEffect(() => {
    OrderService.loadList(query).then(setOrders).catch(console.error);
  }, [query]);

  const upsertStatus = useCallback(
    (id: string | number, status: ORDER_STATUS_ENUM) => {
      setOrders(({ basket, size }) => ({
        basket: basket.map((item) =>
          item.id === id ? { ...item, status } : item,
        ),
        size,
      }));
    },
    [],
  );

  const deleteOrder = useCallback(
    async (id: number | string) => {
      try {
        await OrderService.deleteList([id]);

        setOrders(({ basket, size }) => ({
          basket: basket.filter((item) => item.id !== id),
          size: size - 1,
        }));

        showAlertSuccess(ALERT_MESSAGES.DELETE_SUCCESS);
      } catch {
        showAlertError(ALERT_MESSAGES.DELETE_ERROR);
      }
    },
    [ALERT_MESSAGES],
  );

  const approveOrder = useCallback(
    async (id: string | number, status: ORDER_STATUS_ENUM) => {
      try {
        await OrderService.approveOne(id);

        upsertStatus(id, status);

        showAlertSuccess(ALERT_MESSAGES.UPSERT_SUCCESS);
      } catch {
        showAlertError(ALERT_MESSAGES.UPSERT_ERROR);
      }
    },
    [ALERT_MESSAGES, upsertStatus],
  );

  const upsertOrder = useCallback(
    async (id: string | number, status: ORDER_STATUS_ENUM) => {
      try {
        await OrderService.deleteList([id]);

        upsertStatus(id, status);

        showAlertSuccess(ALERT_MESSAGES.UPSERT_SUCCESS);
      } catch {
        showAlertError(ALERT_MESSAGES.UPSERT_ERROR);
      }
    },
    [ALERT_MESSAGES, upsertStatus],
  );

  return { orders, deleteOrder, approveOrder, upsertOrder };
};
