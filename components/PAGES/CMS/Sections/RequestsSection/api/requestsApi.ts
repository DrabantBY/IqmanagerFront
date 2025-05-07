import { cmsApi } from '../../../../../../store/api/cmsApi';
import { AdminI } from '../../AdminRulesSection/components/AdminsTable/model/types';
import {
  FilterRequestsParams,
  ServerRequestsResponse,
  Request,
} from '../model/types/requests';

const requestsApi = cmsApi.injectEndpoints({
  endpoints: (builder) => ({
    getRequests: builder.query<
      ServerRequestsResponse,
      { page?: number; size?: number }
    >({
      query: () => `/api/getAllRequests`,
    }),
    getRequestById: builder.query<Request, number>({
      query: (id) => `/api/getRequestById/${id}`,
    }),
    filterRequests: builder.mutation<
      ServerRequestsResponse,
      FilterRequestsParams
    >({
      query: (params) => {
        const filteredParams = Object.fromEntries(
          Object.entries(params).filter(
            ([_, value]) =>
              value !== '' && value !== null && value !== undefined,
          ),
        );

        return {
          url: `/api/filterRequest`,
          method: 'POST',
          params: {
            ...filteredParams,
          },
        };
      },
    }),
    getAdminsToControlRequest: builder.query<AdminI[], void>({
      query: () => `/api/getAdminsToControlRequest`,
    }),
    addAdminToRequest: builder.mutation<
      void,
      { requestId: number; adminId: number }
    >({
      query: ({ requestId, adminId }) => ({
        url: `/api/addAdminToRequest/${requestId}/${adminId}`,
        method: 'POST',
      }),
    }),
    setComment: builder.mutation<void, { id: number; comment: string }>({
      query: ({ id, comment }) => ({
        url: `/api/comment`,
        method: 'POST',
        params: { id, comment },
        responseHandler: 'text',
      }),
    }),
  }),
});

export const {
  useGetRequestsQuery,
  useLazyGetRequestByIdQuery,
  useFilterRequestsMutation,
  useGetAdminsToControlRequestQuery,
  useAddAdminToRequestMutation,
  useSetCommentMutation,
} = requestsApi;
