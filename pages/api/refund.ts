import {
  YOOKASSA_API_KEY,
  YOOKASSA_REFUND_URL,
  YOOKASSA_SHOP_ID,
} from '../../consts/payment';

export default async function handler(req, res) {
  if (req.method === 'POST') {
    const { amount, transactionId, paymentStatus } = req.body;
    const shopId = YOOKASSA_SHOP_ID;
    const secretKey = YOOKASSA_API_KEY;
    const idempotenceKey =
      req.headers['idempotence-key'] || '<Ключ идемпотентности>';

    const url = YOOKASSA_REFUND_URL;
    const body = JSON.stringify({
      amount: {
        value: amount.value,
        currency: amount.currency,
      },
      payment_id: transactionId,
    });
    const headers = {
      Authorization:
        'Basic ' + Buffer.from(`${shopId}:${secretKey}`).toString('base64'),
      'Idempotence-Key': idempotenceKey,
      'Content-Type': 'application/json',
    };

    try {
      if (paymentStatus === 'succeeded') {
        const refundResponse = await fetch(url, {
          method: 'POST',
          headers,
          body,
        });
        const data = await refundResponse.json();
        res.status(200).json(data);
      }
    } catch (error) {
      res.status(500).json({ error: 'Ошибка при возврате платежа' });
    }
  } else {
    res.status(405).json({ error: 'Метод не разрешен' });
  }
}
