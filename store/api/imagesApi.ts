import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { HYDRATE } from 'next-redux-wrapper';
import { Banner } from '../../components/PAGES/Landing/model/types/banners';
import { CLIENT_SERVER_BASE } from '../../consts/url';
import type { AnyAction } from 'redux'; 

// Define a service using a base URL and expected endpoints
export const imagesApi = createApi({
  reducerPath: 'imagesApi',
  baseQuery: fetchBaseQuery({
    baseUrl: CLIENT_SERVER_BASE,
    credentials: 'include',
    // headers: {
    //   'Content-Type': 'image/jpeg',
    // },
  }),
  extractRehydrationInfo(action, { reducerPath }) {
    if ((action as AnyAction).type === HYDRATE) {
      return (action as any).payload?.[reducerPath];
    }
  },
  endpoints: (builder) => ({
    getImage: builder.query<Blob, { imageName: string }>({
      query: (args) => {
        return {
          url: `/api/downloadImage?key=${args.imageName}`,
          responseHandler: async (response) => {
            const data = await response.blob();
            return data;
          },
        };
      },
    }),
    getBanners: builder.query<Banner[], void>({
      query: () => {
        return {
          url: `/api/getAllBanners`,
        };
      },
    }),
  }),
});

// Export hooks for usage in functional components, which are
// auto-generated based on the defined endpoints
export const { useGetImageQuery, useGetBannersQuery } = imagesApi;
