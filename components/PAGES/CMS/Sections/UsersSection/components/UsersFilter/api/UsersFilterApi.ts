import { cmsApi } from '../../../../../../../../store/api/cmsApi';
import { ServerUsersResponse } from '../../UsersTable/model/types';
import { FilterUsersParams } from '../model/types';

const UsersFilterApi = cmsApi.injectEndpoints({
  endpoints: (build) => ({
    filterUserss: build.mutation<ServerUsersResponse, FilterUsersParams>({
      query: (params) => {
        const filteredParams = Object.fromEntries(
          Object.entries(params).filter(
            ([_, value]) =>
              value !== '' && value !== null && value !== undefined,
          ),
        );

        return {
          url: `/api/filterUsers`,
          method: 'POST',
          params: {
            ...filteredParams,
          },
        };
      },
    }),
  }),
});

export const { useFilterUserssMutation } = UsersFilterApi;
