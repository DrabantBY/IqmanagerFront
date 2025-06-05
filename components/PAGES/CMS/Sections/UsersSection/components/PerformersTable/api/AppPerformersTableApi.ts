import { cmsApi } from '../../../../../../../../store/api/cmsApi';
import {
  ServerPerformersResponse,
  getAllPerformersParamsI,
  PerformerSideInfoDto,
  PerformerSideInfo,
} from '../model/types';

const AllPerformersTableApi = cmsApi.injectEndpoints({
  endpoints: (build) => ({
    getAllPerformers: build.query<
      ServerPerformersResponse,
      getAllPerformersParamsI
    >({
      query: (params) => ({
        url: '/api/getAllPerformers',
        method: 'GET',
        params,
      }),
    }),

    switchPerformerBlockStatus: build.query<ServerPerformersResponse, number>({
      query: (id) => ({
        url: `/api/switchPerformerBlockStatus/${id}`,
        method: 'PATCH',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
      }),
    }),

    getPerformerSideInfo: build.query<PerformerSideInfo[], { performerId: number }>({
      query: ({ performerId }) => ({
        url: '/api/performerSideInfo',
        method: 'GET',
        params: { performerId },
      }),
    }),

    createPerformerSideInfo: build.mutation<
      string,
      { performerId: number; performerSideInfoDTO: PerformerSideInfoDto }
    >({
      query: ({ performerId, performerSideInfoDTO }) => ({
        url: '/api/performerSideInfo',
        method: 'POST',
        params: { performerId },
        body: performerSideInfoDTO,
        headers: { 'Content-Type': 'application/json' },
        responseHandler: (response) => response.text(),
      }),
    }),

    updatePerformerSideInfo: build.mutation<
      string,
      {
        performerId: number;
        sideInfoId: number;
        performerSideInfoDTO: PerformerSideInfoDto;
      }
    >({
      query: ({ performerId, sideInfoId, performerSideInfoDTO }) => ({
        url: '/api/performerSideInfo',
        method: 'PUT',
        params: {
          performerId,
          sideInfoId,
        },
        body: performerSideInfoDTO,
        headers: { 'Content-Type': 'application/json' },
        responseHandler: (response) => response.text(),
      }),
    }),

    deletePerformerSideInfo: build.mutation<
      string,
      { performerId: number; sideInfoId: number }
    >({
      query: ({ performerId, sideInfoId }) => ({
        url: `/api/performerSideInfo/${sideInfoId}`,
        method: 'DELETE',
        params: { performerId },
        responseHandler: (response) => response.text(),
      }),
    }),
  }),
});

export const {
  useGetAllPerformersQuery,
  useLazySwitchPerformerBlockStatusQuery,
  useGetPerformerSideInfoQuery,
  useCreatePerformerSideInfoMutation,
  useUpdatePerformerSideInfoMutation,
  useDeletePerformerSideInfoMutation,
} = AllPerformersTableApi;
