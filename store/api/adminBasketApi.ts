import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { HYDRATE } from 'next-redux-wrapper';
import type { AnyAction } from 'redux';
import { ADMIN_SERVER_BASE } from '../../consts/url';
import { IBasketItem } from 'components/PAGES/Basket/BasketPageContainer';


export type AdminUser = {
  id: number;
  name: string;
  lastName: string;
  phone: string;
};

export type AdminBasketResponse = {
  basket: IBasketItem[];
  size: number;
};

export const adminBasketApi = createApi({
  reducerPath: 'adminBasketApi',
  baseQuery: fetchBaseQuery({
    baseUrl: ADMIN_SERVER_BASE,
    credentials: 'include',
  }),
  extractRehydrationInfo(action, { reducerPath }) {
    if ((action as AnyAction).type === HYDRATE) {
      return (action as any).payload?.[reducerPath];
    }
  },

  endpoints: (builder) => ({
    searchUsers: builder.query<
      AdminUser[],
      { fullName?: string; id?: number }
    >({
      query: ({ fullName, id }) => {
        const p = new URLSearchParams();
        if (fullName) p.append('fullName', fullName);
        if (id !== undefined) p.append('id', String(id));

        return {
          url: `/api/searchUser?${p.toString()}`,
          method: 'POST',
        };
      },
    }),

    addOrderElForUser: builder.mutation<
      string,
      { userId: number; orderElemList: number[] }
    >({
      query: ({ userId, orderElemList }) => ({
        url: `/api/addOrderElForUser?userId=${userId}`,
        method: 'POST',
        body: orderElemList,
        headers: { 'Content-Type': 'application/json' },
        responseHandler: (res) => res.text(),
      }),
    }),

    getBasket: builder.query<
      AdminBasketResponse,
      {
        userId: number;
        page?: number;
        size?: number;
        filter?: string[];
        idArr?: number[];
      }
    >({
      query: ({ userId, page = 0, size = 10, filter, idArr }) => {
        const p = new URLSearchParams({
          userId: String(userId),
          page: String(page),
          size: String(size),
        });
        if (filter && filter.length) p.append('filter', filter.join(','));

        return {
          url: `/api/basket?${p.toString()}`,
          method: 'GET',
          body: idArr ?? undefined,
          headers: { 'Content-Type': 'application/json' },
        };
      },
    }),

    getUsersWithAdminOrders: builder.query<AdminUser[], void>({
      query: () => '/api/usersWithAdminOrders',
    }),

    deleteOrderElement: builder.mutation<
      string,
      { id: number }
    >({
      query: ({ id }) => ({
        url: `/api/delElOr?id=${id}`,
        method: 'DELETE',
        responseHandler: (res) => res.text(),
      }),
    }),
  }),
});

export const {
  useSearchUsersQuery,
  useAddOrderElForUserMutation,
  useGetBasketQuery,
  useGetUsersWithAdminOrdersQuery,
  useDeleteOrderElementMutation,
} = adminBasketApi;
