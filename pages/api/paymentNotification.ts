import {
  YOOKASSA_API_KEY,
  YOOKASSA_PAYMENT_URL,
  YOOKASSA_SHOP_ID,
} from '../../consts/payment';

// export default async function handler(req, res) {
//   try {
//     // Путь к вашему JSON-файлу
//     const filePath = path.join(process.cwd(), 'data', 'paymentData.json');

//     // Проверяем, существует ли файл
//     if (fs.existsSync(filePath)) {
//       // Читаем содержимое файла
//       const fileContent = fs.readFileSync(filePath, 'utf8');
//       const paymentData = JSON.parse(fileContent); // Парсим данные

//       return res.status(200).json(paymentData); // Возвращаем данные
//     } else {
//       return res.status(404).json({ message: 'No payment data found' });
//     }
//   } catch (error) {
//     console.error('Error reading payment data:', error);
//     return res.status(500).json({ message: 'Error reading payment data' });
//   }
// }

export default async function handler(req, res) {
  if (req.method === 'POST') {
    const { payment_id } = req.body;
    console.log(payment_id);
    const shopId = YOOKASSA_SHOP_ID;
    const secretKey = YOOKASSA_API_KEY;
    const url = YOOKASSA_PAYMENT_URL;
    const headers = {
      Authorization:
        'Basic ' + Buffer.from(`${shopId}:${secretKey}`).toString('base64'),
      'Content-Type': 'application/json',
    };

    try {
      const paymentNotificationResponse = await fetch(`${url}/${payment_id}`, {
        method: 'GET',
        headers,
      });
      const data = await paymentNotificationResponse.json();

      res.status(200).json(data);
    } catch (error) {
      res.status(500).json({ error: 'Ошибка получения уведомления' });
    }
  } else {
    res.status(405).json({ error: 'Метод не разрешен' });
  }
}
