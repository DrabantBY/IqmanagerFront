import { cmsApi } from '../../../../../../../../store/api/cmsApi';
import {
  ServerPerformersResponse,
  getAllPerformersParamsI,
} from '../model/types';

const AllPerformersTableApi = cmsApi.injectEndpoints({
  endpoints: (build) => ({
    getAllPerformers: build.query<
      ServerPerformersResponse,
      getAllPerformersParamsI
    >({
      query: (params) => {
        return {
          url: '/api/getAllPerformers',
          method: 'GET',
          params,
        };
      },
    }),
    switchPerformerBlockStatus: build.query<ServerPerformersResponse, number>({
      query: (id) => {
        return {
          url: `/api/switchPerformerBlockStatus/${id}`,
          method: 'PATCH',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
        };
      },
    }),
  }),
});

export const {
  useGetAllPerformersQuery,
  useLazySwitchPerformerBlockStatusQuery,
} = AllPerformersTableApi;
