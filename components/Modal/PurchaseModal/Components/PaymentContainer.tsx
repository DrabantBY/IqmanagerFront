import Button from 'components/UI/Buttons/Button';
import { IBasketItem } from 'components/PAGES/Basket/BasketPageContainer';
import SberPayButton from './SberPayBtn';
import { nanoid } from '@reduxjs/toolkit';
import { useRouter } from 'next/router';
import React from 'react';
import {
  useCreatePaymentMutation,
} from '../api/paymentsApi';
import { usePaymentActions } from '../model/slice/paymentSlice';
import { useAppDispatch } from 'store/store';
import { addNotification } from 'store/Notifications/notificationsSlice';
import { getSberWidget } from 'lib/sberpay';
import { useRegisterOrderMutation, useUpdatePaymentOrderMutation } from '../api/sberApi';
import { savePaymentProvider } from 'lib/storage';


const PaymentContainer = ({ basketItem }: { basketItem: IBasketItem }) => {
  const { locale, push } = useRouter();
  const dispatch = useAppDispatch();
  const paymentActions = usePaymentActions();

  const [createPayment,      { isLoading: loadingYoo }] = useCreatePaymentMutation();
  const [createSberPayment,  { isLoading: loadingSber }] = useRegisterOrderMutation();
  const [updatePayment] = useUpdatePaymentOrderMutation();

  const handlePaymentYookassa = async () => {
    savePaymentProvider('yookassa'); 
    const key = nanoid();
    try {
      const result = await createPayment({
        amount: {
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

  const handlePaymentSber = async () => {
    savePaymentProvider('sber');
    const orderNumber = String(basketItem.id);
    const returnUrl = `${location.origin}/basket?section=PAID&order_id=${basketItem.id}`;

    try {
      const reg = await createSberPayment({
        amount: Math.round(basketItem.leftToPay * 100), // SberPay expects amount in kopecks not rubles
        orderNumber: String(basketItem.id), 
        returnUrl,
        features: 'FORCE_SSL',
      }).unwrap();

      console.log('SberPay registration result:', reg);
  
      if (reg.errorCode !== 0) {
        throw new Error(reg.errorMessage || 'Ошибка регистрации заказа');
      }
      openWidgetAndSave(reg.orderId);
      
    } catch (err: any) {
      const raw =
        err?.data?.errorMessage ||
        err?.message ||
        'Не удалось зарегистрировать заказ';
      dispatch(addNotification({ styles: 'ERROR', message: raw }));
    }
  
    async function openWidgetAndSave(orderId: string) {
      const widget = await getSberWidget();
      if (!widget) {
        dispatch(
          addNotification({ styles: 'ERROR', message: 'Не удалось открыть виджет SberPay' }),
        );
        return;
      }
  
      widget.open({
        bankInvoiceId: orderId,
        backUrl: returnUrl,
      });
    }
  };

  return (
    <div className="flex flex-col gap-4 mt-4">
      {/* <Button
        title="Оплатить"
        style="FANCY"
        onClick={handlePaymentYookassa}
        disabled={loadingYoo}
        className="h-[50px] w-[250px]"
      /> */}
      <SberPayButton
        loading={loadingSber}
        onClick={handlePaymentSber}
        disabled={loadingSber}
      />
    </div>
  );
};

export default PaymentContainer;
