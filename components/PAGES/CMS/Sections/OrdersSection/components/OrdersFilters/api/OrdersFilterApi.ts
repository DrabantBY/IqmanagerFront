import { cmsApi } from '../../../../../../../../store/api/cmsApi';
import { ServerOrdersResponse } from '../../OrdersTable/model/types';
import { FilterOrdersParams } from '../model/types';

const OrdersFilterApi = cmsApi.injectEndpoints({
  endpoints: (build) => ({
    filterOrders: build.mutation<ServerOrdersResponse, FilterOrdersParams>({
      query: (params) => {
        const filteredParams = Object.fromEntries(
          Object.entries(params).filter(
            ([_, value]) =>
              value !== '' && value !== null && value !== undefined,
          ),
        );

        return {
          url: `/api/filterOrders`,
          method: 'POST',
          params: {
            ...filteredParams,
          },
        };
      },
    }),
  }),
});

export const { useFilterOrdersMutation } = OrdersFilterApi;
