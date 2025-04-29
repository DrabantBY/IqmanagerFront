import { cmsApi } from '../../../../../../../../store/api/cmsApi';
import { getAllUsersParamsI, ServerUsersResponse } from '../model/types';

const AllUsersTableApi = cmsApi.injectEndpoints({
  overrideExisting: true,
  endpoints: (build) => ({
    getAllUsers: build.query<ServerUsersResponse, getAllUsersParamsI>({
      query: (params) => {
        return {
          url: '/api/getAllUsers',
          method: 'GET',
          params,
        };
      },
    }),
    switchUserBlockStatus: build.query<ServerUsersResponse, number>({
      query: (id) => {
        return {
          url: `/api/switchUserBlockStatus/${id}`,
          method: 'PATCH',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
        };
      },
    }),
  }),
});

export const { useGetAllUsersQuery, useLazySwitchUserBlockStatusQuery } =
  AllUsersTableApi;
