import { cmsApi } from '../../../../../../../../store/api/cmsApi';
import { ServerPaymentsFromClientsResponse } from '../../PaymentsFromClientsTable/model/types';
import { FilterPaymentsFromClientsParams } from '../model/types';

const PaymentsFromClientsFilters = cmsApi.injectEndpoints({
  endpoints: (build) => ({
    filterPaymentsFromClients: build.mutation<
      ServerPaymentsFromClientsResponse,
      FilterPaymentsFromClientsParams
    >({
      query: (params) => {
        const filteredParams = Object.fromEntries(
          Object.entries(params).filter(
            ([_, value]) =>
              value !== '' && value !== null && value !== undefined,
          ),
        );

        return {
          url: `/api/filterClientsPayment`,
          method: 'POST',
          params: {
            ...filteredParams,
          },
        };
      },
    }),
  }),
  overrideExisting: true,
});

export const { useFilterPaymentsFromClientsMutation } =
  PaymentsFromClientsFilters;
