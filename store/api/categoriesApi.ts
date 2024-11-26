import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { HYDRATE } from 'next-redux-wrapper';
import { LocalesEnum } from '../../components/Modal/LanguageAndLocation/LanguageSelection';
import { CLIENT_SERVER_BASE } from '../../consts/url';
import { Category } from '../Categories/categoriesSlice';

// Define a service using a base URL and expected endpoints
export const categoriesApi = createApi({
  reducerPath: 'categoriesApi',
  baseQuery: fetchBaseQuery({
    baseUrl: CLIENT_SERVER_BASE,
    credentials: 'include',
  }),
  extractRehydrationInfo(action, { reducerPath }) {
    if (action.type === HYDRATE) {
      return action.payload[reducerPath];
    }
  },

  endpoints: (builder) => ({
    getAllCategories: builder.query<Category[], { lg: LocalesEnum }>({
      query: (args) => `/api/allCategory?lg=${args.lg}`,
    }),
    getHomeCategories: builder.query<Category[], { lg: LocalesEnum }>({
      query: (args) => {
        return {
          url: `/api/?lg=${args.lg ? args.lg : 'ru'}`,
        };
      },
    }),
  }),
});

// Export hooks for usage in functional components, which are
// auto-generated based on the defined endpoints
export const { useGetAllCategoriesQuery, useGetHomeCategoriesQuery } =
  categoriesApi;
