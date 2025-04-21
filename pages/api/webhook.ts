import { PaymentCallbackData } from '../../components/Modal/PurchaseModal/model/types/payments';

export default async function handler(req, res) {
  if (req.method === 'POST') {
    const eventData = req.body as PaymentCallbackData;
    if (!eventData)
      return res
        .status(400)
        .json({ message: 'PaymentResultCallback not found' });
    console.log(eventData);

    try {
      const dataToSend = {
        currency: eventData.object.amount.currency,
        description: eventData.object.description,
        orderElementId: eventData.object.metadata.order_id,
        paidInterest: parseInt(eventData.object.income_amount.value),
        payDate: eventData.object.created_at,
        paymentMethod: eventData.object.payment_method.type,
        paymentStatus: eventData.object.status,
        price: parseInt(eventData.object.amount.value),
        isTest: eventData.object.test,
        transactionId: eventData.object.id,
        refundedAmount: parseInt(eventData.object.refunded_amount.value) || 0,
      };

      console.log(dataToSend);

      //   const resToken = await fetch(`${CLIENT_SERVER_BASE}/api/token`, {
      //     method: 'GET',
      //     credentials: 'include',
      //     headers: {
      //       // Accept: '*/*',
      //       // 'Accept-Encoding': 'gzip, deflate, br',
      //       'Content-Type': 'application/json',
      //     },
      //   });

      //   console.log(resToken);

      // if (resToken.ok) {
      //   const tokenData = await resToken.json();
      //   console.log(tokenData);
      //   // Извлечение данных из ответа
      //   // localStorage.setItem('token', tokenData.token);
      //   // return tokenData; // Возвращаем данные для дальнейшего использования
      // } else {
      //   console.error('Ошибка при получении токена');
      //   // return null; // Возвращаем null в случае ошибки
      // }

      //   const response = await fetch(`${CLIENT_SERVER_BASE}/api/addPayment`, {
      //     method: 'POST',
      //     headers: {
      //       // Authorization: `Bearer ${token}`,
      //       'Content-Type': 'application/json',
      //     },
      //     credentials: 'include',
      //     body: JSON.stringify(dataToSend),
      //   });
      //   console.log(response);

      //   if (!response.ok) {
      //     console.error(
      //       'Ошибка при отправке данных об оплате на сервер:',
      //       response.statusText,
      //     );
      //     return res.status(500).json({
      //       message: 'Ошибка при отправке данных об оплате на сервер',
      //     });
      //   }
      // console.log(
      //   `Payment successful for order ${dataToSend.orderElementId} with payment ID: ${dataToSend.transactionId}`,
      //   eventData,
      // );

      return res.status(200).json({ paymentData: dataToSend });
    } catch (error) {
      console.error('Ошибка при обработке webhook:', error);
      return res.status(500).json({ message: 'Ошибка при обработке webhook' });
    }
  } else {
    res.status(405).json({ error: 'Method not allowed' });
  }
}
