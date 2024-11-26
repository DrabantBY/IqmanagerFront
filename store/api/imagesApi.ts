import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { HYDRATE } from "next-redux-wrapper";

// Define a service using a base URL and expected endpoints
export const imagesApi = createApi({
  reducerPath: "imagesApi",
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_SERVER_BASE,
    credentials: "include",
    headers: {
      "Content-Type": "image/jpeg",
    },
  }),
  extractRehydrationInfo(action, { reducerPath }) {
    if (action.type === HYDRATE) {
      return action.payload[reducerPath];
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
  }),
});

// Export hooks for usage in functional components, which are
// auto-generated based on the defined endpoints
export const { useGetImageQuery } = imagesApi;
