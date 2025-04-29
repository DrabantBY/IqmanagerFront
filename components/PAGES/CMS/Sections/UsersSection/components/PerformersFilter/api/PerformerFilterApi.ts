import { cmsApi } from '../../../../../../../../store/api/cmsApi';
import { ServerPerformersResponse } from '../../../../ContractsSection/components/ContractsFilterForm/model/types';
import { FilterPerformerParams } from '../model/types';

const PerformerFilterApi = cmsApi.injectEndpoints({
  endpoints: (build) => ({
    filterPerformers: build.mutation<
      ServerPerformersResponse,
      FilterPerformerParams
    >({
      query: (params) => {
        const filteredParams = Object.fromEntries(
          Object.entries(params).filter(
            ([_, value]) =>
              value !== '' && value !== null && value !== undefined,
          ),
        );

        return {
          url: `/api/filterPerformer`,
          method: 'POST',
          params: {
            ...filteredParams,
          },
        };
      },
    }),
  }),
});

export const { useFilterPerformersMutation } = PerformerFilterApi;
