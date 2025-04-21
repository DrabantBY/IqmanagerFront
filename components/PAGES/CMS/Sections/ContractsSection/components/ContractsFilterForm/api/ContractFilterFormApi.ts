import { cmsApi } from '../../../../../../../../store/api/cmsApi';
import { ServerContractsResponse } from '../../AllContractsTable/model/types';
import { FilterContractParams } from '../model/types';

const ContractFilterFormApi = cmsApi.injectEndpoints({
  endpoints: (build) => ({
    filterContract: build.mutation<
      ServerContractsResponse,
      FilterContractParams
    >({
      query: (params) => {
        const filteredParams = Object.fromEntries(
          Object.entries(params).filter(
            ([_, value]) =>
              value !== '' && value !== null && value !== undefined,
          ),
        );

        return {
          url: `/api/filterContract`,
          method: 'POST',
          params: {
            ...filteredParams,
          },
        };
      },
    }),
  }),
});

export const { useFilterContractMutation } = ContractFilterFormApi;
