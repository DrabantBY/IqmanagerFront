import { performerApi } from '../../../../../store/api/performerApi';
import {
  PerformerTranportAnnexFormData,
  SignedContract,
} from '../types/ContractFormSchema';

const contractFormApi = performerApi.injectEndpoints({
  endpoints: (build) => ({
    sendContractForm: build.mutation<string, FormData>({
      query(data) {
        return {
          url: '/api/onlineSendContract',
          method: 'POST',
          body: data,
          formData: true,
          responseHandler: (response) => response.text(),
        };
      },
    }),
    sendTransportAnnex: build.mutation<string, PerformerTranportAnnexFormData>({
      query(data) {
        return {
          url: '/api/createTransportAnnex',
          method: 'POST',
          body: data,
          responseHandler: (response) => response.text(),
        };
      },
    }),
    getAllContracts: build.query<SignedContract[], void>({
      query() {
        return {
          url: '/api/getContracts',
          method: 'GET',
        };
      },
    }),
  }),
  overrideExisting: true,
});

export const {
  useSendContractFormMutation,
  useSendTransportAnnexMutation,
  useGetAllContractsQuery,
} = contractFormApi;
