import { cmsApi } from '../../../../../../../../store/api/cmsApi';
import {
  getAllContractsParamsI,
  IContract,
  RejectContractRequest,
  ServerContractsResponse,
  UploadPDFRequest,
} from '../model/types';

const AllContractsTableApi = cmsApi.injectEndpoints({
  endpoints: (build) => ({
    getAllContracts: build.query<
      ServerContractsResponse,
      getAllContractsParamsI
    >({
      query: (params) => {
        return {
          url: '/api/getAllContracts',
          method: 'GET',
          params,
        };
      },
    }),
    uploadPDFFile: build.mutation<string, UploadPDFRequest>({
      query: ({ document, id }) => {
        return {
          url: `/api/addContractDocument?id=${id}`,
          method: 'POST',
          body: document,
        };
      },
    }),
    addDataContract: build.mutation<string, number>({
      query: (id) => ({
        url: `/api/signContract?id=${id}`,
        method: 'POST',
      }),
    }),
    checkDataContract: build.mutation<IContract, number>({
      query: (contractId) => ({
        url: `/api/contractFullInfo?contractId=${contractId}`,
        method: 'POST',
      }),
    }),
    rejectContract: build.mutation<string, RejectContractRequest>({
      query: ({ id, message }) => ({
        url: `/api/rejectContract?id=${id}&message=${message}`,
        method: 'POST',
      }),
    }),
  }),
});

export const {
  useGetAllContractsQuery,
  useUploadPDFFileMutation,
  useAddDataContractMutation,
  useCheckDataContractMutation,
  useRejectContractMutation,
} = AllContractsTableApi;
