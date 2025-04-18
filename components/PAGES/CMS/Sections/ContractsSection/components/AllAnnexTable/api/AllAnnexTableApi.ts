import { cmsApi } from "../../../../../../../../store/api/cmsApi";
import { getAllAnnexesParamsI, ServerAnnexResponse } from "../model/types";


const AllAnnexTableApi = cmsApi.injectEndpoints({
  endpoints: (build) => ({
    getAllAnnexes: build.query<ServerAnnexResponse, getAllAnnexesParamsI>({
      query: (params) =>{
        return {
          url: '/api/getAllContractAnnex',
          method: 'GET',
          params
        };
      },
    }),
  }),
});

export const {
  useGetAllAnnexesQuery
} = AllAnnexTableApi;
