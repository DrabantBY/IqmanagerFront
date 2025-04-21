import { performerApi } from '../../../../../../../store/api/performerApi';
import { Order } from '../types/performerOrders';

interface args {
  orderId: number;
  status: number;
}

interface OrdersResponce {
  orders: Order[];
  size: number;
}

const backofficePerformerOrders = performerApi.injectEndpoints({
  endpoints: (build) => ({
    getPerformerOrders: build.query<
      OrdersResponce,
      { page?: number; size?: number }
    >({
      query: ({ page = 0, size = 10 }) => ({
        url: '/api/myOrders',
        method: 'GET',
        params: { page, size },
      }),
    }),
    takeOrder: build.mutation<string, args>({
      query({ orderId, status }) {
        return {
          url: `api/takeOrder?orderId=${orderId}&status=${status}`,
          method: 'POST',
          responseHandler: (res) => res.text(),
        };
      },
    }),
  }),
  overrideExisting: true,
});

export const { useGetPerformerOrdersQuery, useTakeOrderMutation } =
  backofficePerformerOrders;
