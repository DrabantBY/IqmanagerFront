import { cmsApi } from '../../../../../../../../store/api/cmsApi';
import { getAllModerationPostsServerResponseI } from '../../ModerationPostsTable/model/types';
import { FilterModerationPostsParams } from '../model/types';

const ModerationPostsFiltersApi = cmsApi.injectEndpoints({
  endpoints: (build) => ({
    filterPosts: build.mutation<
      getAllModerationPostsServerResponseI,
      FilterModerationPostsParams
    >({
      query: (params) => {
        const filteredParams = Object.fromEntries(
          Object.entries(params).filter(
            ([_, value]) =>
              value !== '' && value !== null && value !== undefined,
          ),
        );

        return {
          url: `/api/filterPostOnModeration`,
          method: 'POST',
          params: {
            ...filteredParams,
          },
        };
      },
    }),
  }),
});

export const { useFilterPostsMutation } = ModerationPostsFiltersApi;
