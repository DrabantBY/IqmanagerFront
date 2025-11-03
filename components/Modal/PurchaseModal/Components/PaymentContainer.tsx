import { IBasketItem } from 'components/PAGES/Basket/BasketPageContainer';

import { getSberWidget } from 'lib/sberpay';
import { useShowAlert } from '@common/hooks';

const PaymentContainer = ({ basketItem }: { basketItem: IBasketItem }) => {
  const handlePaymentSber = async () => {
    const { showAlertError } = useShowAlert();
    const returnUrl = `${location.origin}/basket?section=PAID&order_id=${basketItem.id}`;

    try {
    } catch (err: any) {
      const raw =
        err?.data?.errorMessage ||
        err?.message ||
        'Не удалось зарегистрировать заказ';
      showAlertError(raw);
    }

    async function openWidgetAndSave(orderId: string) {
      const widget = await getSberWidget();
      if (!widget) {
        showAlertError('Не удалось открыть виджет SberPay');

        return;
      }

      widget.open({
        bankInvoiceId: orderId,
        backUrl: returnUrl,
      });
    }
  };

  return <div className="flex flex-col gap-4 mt-4"></div>;
};

export default PaymentContainer;
