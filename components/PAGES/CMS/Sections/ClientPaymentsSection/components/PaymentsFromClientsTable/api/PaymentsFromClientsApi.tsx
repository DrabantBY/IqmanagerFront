import { cmsApi } from '../../../../../../../../store/api/cmsApi';
import {
  ServerPaymentsFromClientsResponse,
  getAllPaymentsFromClientsParamsI,
} from '../model/types';

const PaymentsFromClientsApi = cmsApi.injectEndpoints({
  endpoints: (build) => ({
    getAllClientsPayments: build.query<
      ServerPaymentsFromClientsResponse,
      getAllPaymentsFromClientsParamsI
    >({
      query: (params) => {
        return {
          url: '/api/getAllClientsPayments',
          method: 'GET',
          params,
        };
      },
    }),
  }),
});

export const { useGetAllClientsPaymentsQuery } = PaymentsFromClientsApi;
