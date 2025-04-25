import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { HYDRATE } from 'next-redux-wrapper';
import { LocalesEnum } from '../../components/Modal/LanguageAndLocation/LanguageSelection';
import { CalendarDataType } from '../../components/Modal/OrderModal/Forms/TimeSelectionForm/TimeSelectionForm';
import {
  PaymentCallBackStatus,
  PaymentNotification,
  PaymentNotificationResponse,
} from '../../components/Modal/PurchaseModal/model/types/payments';
import {
  IBasketItem,
  OrderStatusEnum,
} from '../../components/PAGES/Basket/BasketPageContainer';
import { CardContentDataInterface } from '../../components/UI/PostCard/components/CardContent';
import { CLIENT_SERVER_BASE } from '../../consts/url';
import { SortingOptions } from '../../pages/posts/[pid]/[page]';

import { CurrencyEnum } from '../../utils/currency/getCurrencyIcon';
import { Category } from '../Categories/categoriesSlice';
import { IndividualPost } from '../Posts/postByIdSlice';
import { Post } from '../Posts/postsSlice';
import type { AnyAction } from 'redux'; 

type UserDataType = {
  id: number;
  name: string;
  lastName: string;
  email: string;
  web: string;
  country: string;
  currency: CurrencyEnum;
  region: string;
  city: string;
  agent: boolean;
};

// Define a service using a base URL and expected endpoints
export const iqmanagerApi = createApi({
  reducerPath: 'iqmanagerApi',
  baseQuery: fetchBaseQuery({
    baseUrl: CLIENT_SERVER_BASE,
    credentials: 'include',
  }),
  // tagTypes: ['BasketOrders'],
  extractRehydrationInfo(action, { reducerPath }) {
    if ((action as AnyAction).type === HYDRATE) {
      return (action as any).payload?.[reducerPath];
    }
  },

  endpoints: (builder) => ({
    getUserData: builder.query<UserDataType, any>({
      query: () => {
        return {
          url: `/api/user`,
          credentials: 'include',
        };
      },
    }),
    getFavorites: builder.query<
      CardContentDataInterface[],
      { favoritesArray?: number[] }
    >({
      query: (args) => {
        if (args.favoritesArray && args.favoritesArray.length > 0) {
          return {
            url: `/api/favorites`,
            body: args.favoritesArray,
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            credentials: 'include',
          };
        }
        return {
          url: `/api/favorites`,
          method: 'POST',
          body: null,
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
          },
        };
      },
    }),

    getBasket: builder.query<
      { basket: IBasketItem[]; size: number },
      {
        ids?: number[];
        refetchToggle?: any;
        orderStatuses?: OrderStatusEnum[];
        page?: number;
        size?: number;
      }
    >({
      query: (args) => {
        const { ids, orderStatuses, page = 0, size = 10 } = args;

        const url = `/api/basket?page=${page}&size=${size}${
          orderStatuses && orderStatuses.length > 0
            ? `&filter=${orderStatuses.join(',')}`
            : ''
        }`;

        if (ids) {
          return {
            url,
            credentials: 'include',
            body: ids,
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
            },
          };
        }
        return {
          url,
          credentials: 'include',
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        };
      },
      // providesTags: ['BasketOrders'],
    }),
    getPurchasedPhones: builder.query<PurchasedPhoneType[], string>({
      query: (country) => {
        return {
          url: `/api/getPurchasedPhone`,
          credentials: 'include',
        };
      },
      extraOptions: {},
    }),
    getCountries: builder.query<CountryType[], string>({
      query: (country) => `/api/choiceCountry/${country}`,
      extraOptions: {},
    }),
    getRegions: builder.query<
      RegionType[],
      { parentId: number; region: string }
    >({
      query: (args) => `/api/choiceRegion/${args.parentId}/${args.region}`,
    }),
    getCities: builder.query<CityType[], { parentId: number; city: string }>({
      query: (args) => `/api/choiceCity/${args.parentId}/${args.city}`,
    }),
    //
    getPostById: builder.query<
      IndividualPost,
      { id: number; language: LocalesEnum }
    >({
      query: (args) => `/api/post/${args.id}?lg=${args.language}`,
    }),
    getCalendarDataById: builder.query<CalendarDataType[], number>({
      query: (postId) => `/api/getCalendar?idPost=${postId}`,
    }),
    getAllCategories: builder.query<Category[], { lg: LocalesEnum }>({
      query: (args) => `/api/allCategory?lg=${args.lg}`,
    }),

    searchPosts: builder.query<
      { data: Post[]; numPosts: number; searchValue: string },
      {
        searchEntry: string;
        page: number;
        quantity: number;
        sortingType?: SortingOptions;
        minPrice?: number;
        maxPrice?: number;
        minStars?: number;
        date?: string | null;
      }
    >({
      query: ({
        searchEntry,
        page,
        quantity,
        sortingType = 'price,asc',
        maxPrice,
        minPrice,
        minStars,
        date,
      }) => {
        let baseURL = `/api/search?s=${searchEntry}`;
        baseURL += `&p=${page ? page : 0}`;
        baseURL += `&q=${quantity ? quantity : 10}`;
        if (maxPrice) {
          baseURL += `&max=${maxPrice}`;
        }
        if (minPrice) {
          baseURL += `&min=${minPrice}`;
        }
        if (minStars) {
          baseURL += `&stars=${minStars}`;
        }
        if (sortingType) {
          baseURL += `&order=${sortingType}`;
        }
        if (date) {
          baseURL += `&date=${encodeURIComponent(date)}`;
        }

        return {
          url: baseURL,
          responseHandler: async (response) => {
            // const numPosts: number = await parseInt(response.headers.get('QP'));
            const data = await response.json();
            const totalCount = data?.totalCount ?? 0;
            const searchValue = searchEntry;
            return {
              data: data?.posts ?? [],
              numPosts: totalCount,
              searchValue,
            };
          },
        };
      },
    }),
    getOrderByTransactionId: builder.query<PaymentNotificationResponse, string>(
      {
        query: (transactionId) => ({
          url: `/api/getPaymentByTransactionId/${transactionId}`,
          method: 'GET',
        }),
      },
    ),
    // requestRefund: builder.query<void,  number>({
    //   query: (arg) => ({
    //     url: `api/requestRefund/${arg}`,
    //     method: 'GET',
    //   }),
    // }),
    addPayment: builder.mutation<
      PaymentNotificationResponse,
      PaymentNotification
    >({
      query: (data) => ({
        url: '/api/addPayment',
        method: 'POST',
        body: data,
      }),
    }),
    deleteOrderByBasketItemId: builder.mutation<
      string,
      { data: number[]; autoReject?: boolean }
    >({
      query: ({ data, autoReject }) => ({
        url: '/api/delElOr',
        method: 'DELETE',
        params: autoReject ? { autoReject } : undefined,
        body: data,
        responseHandler: (res) => res.text(),
      }),
      // invalidatesTags: ['BasketOrders'],
    }),
  }),
});

// Export hooks for usage in functional components, which are
// auto-generated based on the defined endpoints
export const {
  useGetPostByIdQuery,
  useGetCalendarDataByIdQuery,
  useSearchPostsQuery,
  useGetCitiesQuery,
  useGetCountriesQuery,
  useGetRegionsQuery,
  useGetFavoritesQuery,
  useGetBasketQuery,
  useGetUserDataQuery,
  useGetPurchasedPhonesQuery,
  useGetOrderByTransactionIdQuery,
  // useRequestRefundQuery,
  useAddPaymentMutation,
  useDeleteOrderByBasketItemIdMutation,
} = iqmanagerApi;

export type CountryType = {
  id: number;
  country: string;
};
export type RegionType = {
  id: number;
  region: string;
  country_id: number;
};
export type CityType = { id: number; city: string; region: number };

export type PurchasedPhoneType = {
  phone: string;
  postId: number;
  postName: string;
  performerName: string;
  zipImage: string;
  blurImage: string;
};
