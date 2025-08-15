import { TbankBtn } from '@tbank/components/TbankBtn';
import { SberBtn } from './SberBtn';

import { IBasketItem } from 'components/PAGES/Basket/BasketPageContainer';

import { useAppDispatch } from 'store/store';
import { addNotification } from 'store/Notifications/notificationsSlice';
import { useRegisterOrderMutation } from '../api/sberApi';
import { savePaymentProvider } from 'lib/storage';
import { getSberWidget } from 'lib/sberpay';

const PaymentContainer = ({ basketItem }: { basketItem: IBasketItem }) => {
  const dispatch = useAppDispatch();

  const [createSberPayment, { isLoading: loadingSber }] =
    useRegisterOrderMutation();

  const handlePaymentSber = async () => {
    savePaymentProvider('sber');

    const returnUrl = `${location.origin}/basket?section=PAID&order_id=${basketItem.id}`;

    try {
      const reg = await createSberPayment({
        amount: Math.round(basketItem.leftToPay * 100), // SberPay expects amount in kopecks not rubles
        orderNumber: String(basketItem.id),
        returnUrl,
        features: 'FORCE_SSL',
      }).unwrap();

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
          addNotification({
            styles: 'ERROR',
            message: 'Не удалось открыть виджет SberPay',
          }),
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
      <SberBtn onClick={handlePaymentSber} disabled={loadingSber} />
      <TbankBtn orderId={basketItem.id} />
    </div>
  );
};

export default PaymentContainer;
