import { nanoid } from '@reduxjs/toolkit';
import { useRouter } from 'next/router';
import React from 'react';
import { formatPrice } from '../../../../utils/strings/formatPrice';
import {
  IBasketItem,
  OrderStatusEnum,
} from '../../../PAGES/Basket/BasketPageContainer';
import Button from '../../../UI/Buttons/Button';
import { LocalesEnum } from '../../LanguageAndLocation/LanguageSelection';
import { useCreatePaymentMutation } from '../api/paymentsApi';
import { usePaymentActions } from '../model/slice/paymentSlice';

const PaymentContainer = ({ basketItem }: { basketItem: IBasketItem }) => {
  const locale = useRouter().locale;
  const { push } = useRouter();
  const paymentActions = usePaymentActions();

  const [createPayment, { isLoading }] = useCreatePaymentMutation();

  const handlePayment = async () => {
    const key = nanoid();
    try {
      const result = await createPayment({
        amount: {
          // value: basketItem.status === OrderStatusEnum.WAITING_PAYMENT && basketItem.prepayment > 0 ? (basketItem.leftToPay / 100) * basketItem.prepayment : basketItem.leftToPay,
          value: basketItem.leftToPay,
          currency: basketItem.currency,
        },
        description: `${basketItem.name}+${basketItem.id_post}`,
        idempotenceKey: key,
        orderId: basketItem.id,
      }).unwrap();
      if (
        result.confirmation.type === 'redirect' &&
        result.status === 'pending'
      ) {
        await paymentActions.setField({
          key: 'transactionId',
          value: result.id,
        });
        localStorage.setItem('transactionId', result.id);
        push(result.confirmation.confirmation_url);
      }
    } catch (error) {
      console.error('Ошибка при создании платежа:', error);
    }
  };
  const title = 'Оплатить';
  return (
    <div className="w-full py-4 my-4 border-t flex items-center justify-between gap-x-2">
      <div className="w-fit min-w-[280px]">
        <Button
          type="button"
          style="FANCY"
          title={title}
          onClick={handlePayment}
          disabled={isLoading}
        />
      </div>
    </div>
  );
};

export default PaymentContainer;
