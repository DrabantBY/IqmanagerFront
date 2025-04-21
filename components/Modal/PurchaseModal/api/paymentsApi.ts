import { paymentApi } from '../../../../store/api/paymentApi';
import {
  OrderData,
  PaymentCallbackNotification,
  PaymentResultData,
  RefundData,
  RefundResultData,
} from '../model/types/payments';

const paymentsApi = paymentApi.injectEndpoints({
  endpoints: (builder) => ({
    createPayment: builder.mutation<PaymentResultData, OrderData>({
      query: (paymentData) => ({
        url: 'payment',
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Idempotence-Key':
            paymentData.idempotenceKey || '<Ключ идемпотентности>',
        },
        body: {
          amount: paymentData.amount,
          description: paymentData.description,
          metaData: paymentData.orderId,
        },
      }),
    }),
    createPaymentNotification: builder.mutation<
      PaymentCallbackNotification,
      { payment_id: string }
    >({
      query: ({ payment_id }) => ({
        url: 'paymentNotification',
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: { payment_id },
      }),
    }),
    createRefund: builder.mutation<RefundResultData, RefundData>({
      query: (refundData) => ({
        url: 'refund',
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Idempotence-Key':
            refundData.idempotenceKey || '<Ключ идемпотентности>',
        },
        body: {
          amount: refundData.amount,
          transactionId: refundData.transactionId,
          paymentStatus: refundData.paymentStatus,
        },
      }),
    }),
  }),
});

export const {
  useCreatePaymentMutation,
  useCreatePaymentNotificationMutation,
  useCreateRefundMutation,
} = paymentsApi;
