import { cmsApi } from '../../../../../../../store/api/cmsApi';
import {
  getAllSEOParamsI,
  SEOFilterParams,
  seoPostCreateDTO,
  seoPostUpdateDTO,
  ServerSEOFilteredResponse,
  ServerSEOResponse,
  SEOPost,
} from '../model/types';

const SEOTableApi = cmsApi.injectEndpoints({
  endpoints: (build) => ({
    getAllSEOPosts: build.query<ServerSEOResponse, getAllSEOParamsI>({
      query: (params) => ({
        url: '/api/getAllSeoPosts',
        method: 'GET',
        params,
      }),
    }),

    createSeoPost: build.mutation<void, seoPostCreateDTO>({
      query: (seoPostCreateDTO) => ({
        url: '/api/createSeoPost',
        method: 'POST',
        body: seoPostCreateDTO,
      }),
    }),

    deleteSeoPostById: build.mutation<Response, number>({
      query: (id) => ({
        url: `/api/deleteSeoPostById/${id}`,
        method: 'DELETE',
      }),
    }),

    filterSeoPost: build.mutation<ServerSEOFilteredResponse, SEOFilterParams>({
      query: (params) => {
        const filteredParams = Object.fromEntries(
          Object.entries(params).filter(
            ([_, value]) =>
              value !== '' && value !== null && value !== undefined,
          ),
        );

        return {
          url: '/api/filterSeoPost',
          method: 'POST',
          body: filteredParams,
        };
      },
    }),

    getSeoPostById: build.query<SEOPost, number>({
      query: (id) => ({
        url: `/api/getSeoPostById/${id}`,
        method: 'GET',
      }),
    }),

    updateSeoPost: build.mutation<
      void,
      { id: number; seoPostUpdateDTO: seoPostUpdateDTO }
    >({
      query: ({ id, seoPostUpdateDTO }) => ({
        url: `/api/updateSeoPost/${id}`,
        method: 'PUT',
        body: seoPostUpdateDTO,
      }),
    }),
  }),
});

export const {
  useGetAllSEOPostsQuery,
  useCreateSeoPostMutation,
  useDeleteSeoPostByIdMutation,
  useFilterSeoPostMutation,
  useGetSeoPostByIdQuery,
  useUpdateSeoPostMutation,
} = SEOTableApi;
