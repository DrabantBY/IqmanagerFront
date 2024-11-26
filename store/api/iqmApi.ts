import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { HYDRATE } from "next-redux-wrapper";
import { LocalesEnum } from "../../components/Modal/LanguageAndLocation/LanguageSelection";
import { CalendarDataType } from "../../components/Modal/OrderModal/Forms/TimeSelectionForm/TimeSelectionForm";
import {
  IBasketItem,
  OrderStatusEnum,
} from "../../components/PAGES/Basket/BasketPageContainer";

import { CardContentDataInterface } from "../../components/UI/PostCard/CardContent";
import { CurrencyEnum } from "../../utils/currency/getCurrencyIcon";
import { Category } from "../Categories/categoriesSlice";
import { IndividualPost } from "../Posts/postByIdSlice";
import { Post } from "../Posts/postsSlice";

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
  reducerPath: "iqmanagerApi",
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_SERVER_BASE,
    credentials: "include",
  }),
  extractRehydrationInfo(action, { reducerPath }) {
    if (action.type === HYDRATE) {
      return action.payload[reducerPath];
    }
  },

  endpoints: (builder) => ({
    getUserData: builder.query<UserDataType, any>({
      query: () => {
        return {
          url: `/api/user`,
          credentials: "include",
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
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            credentials: "include",
          };
        }
        return {
          url: `/api/favorites`,
          method: "POST",
          body: null,
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
        };
      },
    }),

    getBasket: builder.query<
      IBasketItem[],
      { ids?: number[]; refetchToggle?: any; orderStatuses?: OrderStatusEnum[] }
    >({
      query: (args) => {
        if (args.ids) {
          return {
            url: `/api/basket`,
            credentials: "include",
            body: args.ids,
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
          };
        }
        return {
          url: `/api/basket${
            args.orderStatuses && args.orderStatuses.length > 0
              ? "?filter=" + args.orderStatuses.join(",")
              : ""
          }`,
          credentials: "include",
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
        };
      },
    }),

    getPurchasedPhones: builder.query<PurchasedPhoneType[], string>({
      query: (country) => {
        return {
          url: `/api/getPurchasedPhone`,
          credentials: "include",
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
        sortingType?: "pu" | "pd" | "su" | "sd" | "none";
        minPrice?: number;
        maxPrice?: number;
        minStars?: number;
      }
    >({
      query: ({
        searchEntry,
        page,
        quantity,
        sortingType,
        maxPrice,
        minPrice,
        minStars,
      }) => {
        let baseURL = `/api/search?s=${searchEntry}`;
        baseURL += `&p=${page ? page : 1}`;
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
        if (sortingType && sortingType !== "none") {
          baseURL += `&${sortingType}=true`;
        }
        return {
          url: baseURL,
          responseHandler: async (response) => {
            const numPosts: number = await parseInt(response.headers.get("QP"));
            const data = await response.json();
            const searchValue = searchEntry;
            return {
              data,
              numPosts: numPosts ? numPosts : 0,
              searchValue,
            };
          },
        };
      },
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
