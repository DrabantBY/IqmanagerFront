import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { HYDRATE } from 'next-redux-wrapper';
import type { AnyAction } from 'redux'; 
import { ADMIN_SERVER_BASE } from '../../consts/url';

// Define a service using a base URL and expected endpoints
export const cmsApi = createApi({
  reducerPath: 'cmsApi',
  baseQuery: fetchBaseQuery({
    baseUrl: ADMIN_SERVER_BASE,
    credentials: 'include',
  }),
  tagTypes: ['Categories'],
  extractRehydrationInfo(action, { reducerPath }) {
    if ((action as AnyAction).type === HYDRATE) {
      return (action as any).payload?.[reducerPath];
    }
  },
  endpoints: () => ({}),
});

// Export hooks for usage in functional components, which are
// auto-generated based on the defined endpoint
