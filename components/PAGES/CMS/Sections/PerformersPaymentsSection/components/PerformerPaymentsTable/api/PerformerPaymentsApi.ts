import { cmsApi } from "../../../../../../../../store/api/cmsApi";
import { ServerPerformerPaymentsResponse, getAllPerformerPaymentsParamsI, ClientData } from "../model/types";

const PerformerPaymentsApi = cmsApi.injectEndpoints({
  endpoints: (build) => ({
    getAllPerformersPayments: build.query<ServerPerformerPaymentsResponse, getAllPerformerPaymentsParamsI>({
      query: (params) => {
        return {
          url: '/api/getAllPerformersPayments',
          method: 'GET',
          params,
        };
      },
    }),
    getBankPassportIndividualDetailsByPaymentId: build.query<ClientData, { paymentId: string }>({
      query: (params) => {
        return {
          url: '/api/getBankPassportIndividualDetailsByPaymentId',
          method: 'POST',
          params,
        };
      },
    }),
    addPayToPerfPDF: build.mutation<string, { transactionId: string, file: FormData }>({
      query: ({ transactionId, file }) => {
        return {
          url: '/api/addPayToPerfPDF',
          method: 'POST',
          params: { transactionId },
          body: file,
          responseHandler: (response) => response.text(),
        };
      },
    }),
    makePaidToPerf: build.mutation<string, string>({
      query: (transactionId) => {
        return {
          url: '/api/makePaidToPerf',
          method: 'PUT',
          params: { transactionId },
          responseHandler: (response) => response.text(),
        };
      },
    }),
  }),
});

export const {
  useGetAllPerformersPaymentsQuery,
  useGetBankPassportIndividualDetailsByPaymentIdQuery,
  useAddPayToPerfPDFMutation,
  useMakePaidToPerfMutation,
} = PerformerPaymentsApi;