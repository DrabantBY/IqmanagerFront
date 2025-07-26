import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { HYDRATE } from 'next-redux-wrapper';
import type { AnyAction } from 'redux';
import { CLIENT_SERVER_BASE } from '../../consts/url';
import { LocalesEnum } from '../../components/Modal/LanguageAndLocation/LanguageSelection';
import type { CategoriesType } from '@categories/types';

export const categoriesApi = createApi({
  reducerPath: 'categoriesApi',

  baseQuery: fetchBaseQuery({
    baseUrl: CLIENT_SERVER_BASE,
    credentials: 'include',
  }),

  extractRehydrationInfo(action, { reducerPath }) {
    if ((action as AnyAction).type === HYDRATE) {
      return (action as any).payload?.[reducerPath];
    }
  },

  endpoints: (builder) => ({
    getAllCategories: builder.query<CategoriesType.Menu[], { lg: LocalesEnum }>(
      {
        query: ({ lg }) => `/api/allCategory?lg=${lg}`,
      },
    ),

    getHomeCategories: builder.query<
      CategoriesType.Menu[],
      { lg: LocalesEnum }
    >({
      query: ({ lg }) => ({ url: `/api/?lg=${lg ?? 'ru'}` }),
    }),
  }),
});

export const { useGetAllCategoriesQuery, useGetHomeCategoriesQuery } =
  categoriesApi;
