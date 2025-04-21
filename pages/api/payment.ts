import {
  YOOKASSA_API_KEY,
  YOOKASSA_PAYMENT_RETURN_URL,
  YOOKASSA_PAYMENT_URL,
  YOOKASSA_SHOP_ID,
} from '../../consts/payment';

export default async function handler(req, res) {
  if (req.method === 'POST') {
    const { amount, description, metaData } = req.body;
    const shopId = YOOKASSA_SHOP_ID;
    const secretKey = YOOKASSA_API_KEY;
    const idempotenceKey =
      req.headers['idempotence-key'] || '<Ключ идемпотентности>';

    const host = req.headers.host;
    const protocol = req.headers['x-forwarded-proto'] || 'https';
    const returnUrl = `${protocol}://${host}/basket?section=PAID&order_id=${metaData}`;

    const url = YOOKASSA_PAYMENT_URL;
    const body = JSON.stringify({
      amount: {
        value: amount.value,
        currency: amount.currency,
      },
      capture: true,
      confirmation: {
        type: 'redirect',
        return_url: returnUrl,
      },
      description: description,
      metadata: {
        order_id: metaData,
      },
    });

    const headers = {
      Authorization:
        'Basic ' + Buffer.from(`${shopId}:${secretKey}`).toString('base64'),
      'Idempotence-Key': idempotenceKey,
      'Content-Type': 'application/json',
    };

    try {
      const paymentResponse = await fetch(url, {
        method: 'POST',
        headers,
        body,
      });
      const data = await paymentResponse.json();
      res.status(200).json(data);
    } catch (error) {
      res.status(500).json({ error: 'Ошибка при создании платежа' });
    }
  } else {
    res.status(405).json({ error: 'Метод не разрешен' });
  }
}
