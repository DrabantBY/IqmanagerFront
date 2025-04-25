import { createApi } from '@reduxjs/toolkit/query/react';
import { fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { HYDRATE } from 'next-redux-wrapper';
import { PERFORMER_SERVER_BASE } from '../../consts/url';
import type { AnyAction } from 'redux'; 

export const performerApi = createApi({
  reducerPath: 'performerApi',
  baseQuery: fetchBaseQuery({
    baseUrl: PERFORMER_SERVER_BASE,
    credentials: 'include',
  }),
  extractRehydrationInfo(action, { reducerPath }) {
    if ((action as AnyAction).type === HYDRATE) {
      return (action as any).payload?.[reducerPath];
    }
  },
  endpoints: () => ({}),
});
