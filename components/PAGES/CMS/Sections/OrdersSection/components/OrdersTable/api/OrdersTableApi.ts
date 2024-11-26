import { cmsApi } from "../../../../../../../../store/api/cmsApi";
import { getAllOrdersParamsI, ServerOrdersResponse } from "../model/types";

const OrdersTableApi = cmsApi.injectEndpoints({
  endpoints: (build) => ({
    getAllOrders: build.query<ServerOrdersResponse, getAllOrdersParamsI>({
      query: (params) =>{ 
        return {
          url: '/api/getAllOrderOnModeration',
          method: 'GET',
          params
        }; 
      },
    }),
  }),
});

export const { 
  useGetAllOrdersQuery 
} = OrdersTableApi;
