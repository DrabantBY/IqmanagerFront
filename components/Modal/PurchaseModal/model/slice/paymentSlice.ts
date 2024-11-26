import { PayloadAction } from '@reduxjs/toolkit';
import { buildSlice } from '../../../../../store/lib/buildSlice/buildSlice';
import { PaymentNotification } from '../types/payments';

const initialState: PaymentNotification = {
  transactionId: null,
};

interface Payload<T extends keyof PaymentNotification> {
  key: T;
  value: PaymentNotification[T];
}


const payment = buildSlice({
  name: 'payment',
  initialState,
  reducers: {
    setField: <T extends keyof PaymentNotification>(
      state: PaymentNotification,
      { payload }: PayloadAction<Payload<T>>,
    ) => {
      state[payload.key] = payload.value;
    },
    clearNotification: (state: PaymentNotification) => {
      let key: keyof PaymentNotification;
      for (key in state) {
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore
        state[key] = initialState[key];
      }
    },
  },
});

export const [usePaymentActions, paymentSlice] = payment;
