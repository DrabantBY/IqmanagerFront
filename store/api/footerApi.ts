import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { CLIENT_SERVER_BASE } from '../../consts/url';
import { PosterType } from '../../pages/posters';

// Define a service using a base URL and expected endpoints
export const footerApi = createApi({
  reducerPath: 'footerApi',
  baseQuery: fetchBaseQuery({
    baseUrl: CLIENT_SERVER_BASE,
    credentials: 'include',
  }),
  endpoints: (builder) => ({
    getPosters: builder.query<PosterType[], null>({
      query: () => `/api/poster/`,
    }),
    getPhotoReports: builder.query<PosterType[], null>({
      query: () => `/api/photoReport/`,
    }),
  }),
});

// Export hooks for usage in functional components, which are
// auto-generated based on the defined endpoints
export const { useGetPostersQuery, useGetPhotoReportsQuery } = footerApi;
