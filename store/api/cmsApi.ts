import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { HYDRATE } from "next-redux-wrapper";
import { LocalesEnum } from "../../components/Modal/LanguageAndLocation/LanguageSelection";
import { Category } from "../Categories/categoriesSlice";

// Define a service using a base URL and expected endpoints
export const cmsApi = createApi({
  reducerPath: "cmsApi",
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_CMS_SERVER_BASE,
    credentials: "include",
  }),
  extractRehydrationInfo(action, { reducerPath }) {
    if (action.type === HYDRATE) {
      return action.payload[reducerPath];
    }
  },

  endpoints: (builder) => ({
    getAllCategories: builder.query<Category[], { lg: LocalesEnum }>({
      query: (args) => `/api/allCategory`,
    }),
  }),
});

// Export hooks for usage in functional components, which are
// auto-generated based on the defined endpoints
export const { useGetAllCategoriesQuery } = cmsApi;
