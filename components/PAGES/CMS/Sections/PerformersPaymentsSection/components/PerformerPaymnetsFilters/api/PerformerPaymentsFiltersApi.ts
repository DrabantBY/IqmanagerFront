import { cmsApi } from '../../../../../../../../store/api/cmsApi';
import { ServerPerformerPaymentsResponse } from '../../PerformerPaymentsTable/model/types';
import { FilterPerformerPaymentsParams } from '../model/types';

const PerformerPaymentsFiltersApi = cmsApi.injectEndpoints({
  endpoints: (build) => ({
    filterPerformerPayments: build.mutation<
      ServerPerformerPaymentsResponse,
      FilterPerformerPaymentsParams
    >({
      query: (params) => {
        const filteredParams = Object.fromEntries(
          Object.entries(params).filter(
            ([_, value]) =>
              value !== '' && value !== null && value !== undefined,
          ),
        );

        return {
          url: `/api/filterPaymentsToPerformer`,
          method: 'POST',
          params: {
            ...filteredParams,
          },
        };
      },
    }),
  }),
});

export const { useFilterPerformerPaymentsMutation } =
  PerformerPaymentsFiltersApi;
