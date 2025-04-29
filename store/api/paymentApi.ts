import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { HYDRATE } from 'next-redux-wrapper';
import type { AnyAction } from 'redux'; 

export const paymentApi = createApi({
  reducerPath: 'paymentApi',
  baseQuery: fetchBaseQuery({
    baseUrl: '/api',
    credentials: 'include',
  }),
  extractRehydrationInfo(action, { reducerPath }) {
    if ((action as AnyAction).type === HYDRATE) {
      return (action as any).payload?.[reducerPath];
    }
  },
  endpoints: () => ({}),
});
