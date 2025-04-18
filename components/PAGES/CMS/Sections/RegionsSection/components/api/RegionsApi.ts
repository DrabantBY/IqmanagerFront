import { cmsApi } from "../../../../../../../store/api/cmsApi";
import { GetAllCitiesResponce, GetAllCitiesParams } from "../model/types";

const RegionsApi = cmsApi.injectEndpoints({
  overrideExisting: true,
  endpoints: (build) => ({
    getAllCities: build.query<GetAllCitiesResponce, GetAllCitiesParams>({
      query: (params) =>{ 
        return {
          url: 'api/getAllCities',
          method: 'GET',
          params
        }; 
      },
    }),
  }),
});

export const {
  useGetAllCitiesQuery
} = RegionsApi;
