import { iqmanagerApi } from "store/api";
import { DeclineOrderRequest, RegisterOrderRequest, RegisterOrderResponse, UpdatePaymentOrderRequest } from "../model/types/sberApiTypes";


const SberPaymentApi = iqmanagerApi.injectEndpoints({
  endpoints: (build) => ({
    declineOrder: build.mutation<void, DeclineOrderRequest>({
      query: (body) => ({
        url: "/api/sberpay/declineOrder",
        method: "DELETE",
        body,
      }),
    }),

    registerOrder: build.mutation<RegisterOrderResponse, RegisterOrderRequest>({
      query: (body) => ({
        url: "/api/sberpay/registerOrder",
        method: "POST",
        body,
      }),
    }),

    updatePaymentOrder: build.mutation<void, UpdatePaymentOrderRequest>({
      query: (body) => ({
        url: "/api/sberpay/updatePaymentOrder",
        method: "POST",
        body,
      }),
    }),
  }),
});

export const {
  useDeclineOrderMutation,
  useRegisterOrderMutation,
  useUpdatePaymentOrderMutation,
} = SberPaymentApi;
