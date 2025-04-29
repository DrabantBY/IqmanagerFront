import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { CLIENT_SERVER_BASE } from '../../consts/url';

export const landingApi = createApi({
  reducerPath: 'landingApi',
  baseQuery: fetchBaseQuery({
    baseUrl: CLIENT_SERVER_BASE,
    credentials: 'include',
  }),
  endpoints: (builder) => ({
    getPopularCategories: builder.query<CategoryFromApi[], void>({
      query: () => 'api/pop',
    }),
    getPopularStars: builder.query<StarFromApi[], void>({
      query: () => 'api/stars',
    }),
  }),
});

export interface CategoryFromApi {
  id: number;
  idParent: number;
  itsEnd: boolean;
  hidden: boolean;
  image: string;
  blurImage: string | null;
  categoryNames: string;
  history: string | null;
  template: string | null;
}

export interface StarFromApi {
  id: number;
  name: string;
  title: string;
  image: string;
  blurImage: string;
  address: string;
  views: number;
  like: boolean;
  stars: number;
  star: boolean;
  lowPrice: boolean;
  price: number;
  currency: string;
  paymentType: string;
  status: string;
}

export const {
  useGetPopularCategoriesQuery,
  useGetPopularStarsQuery,
} = landingApi;
