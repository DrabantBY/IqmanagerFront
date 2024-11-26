// РАСКОМЕНТИРОВАТЬ, КОГДА БУДЕТ РЕАЛЬНЫЙ МАГАЗИН

// export const YOOKASSA_SHOP_ID =
//   process.env.NODE_ENV === 'production'
//     ? `${process.env.NEXT_PUBLIC_YOOKASSA_SHOP_ID}`
//     : `${process.env.NEXT_PUBLIC_YOOKASSA_TEST_SHOP_ID }`;
export const YOOKASSA_SHOP_ID = `${process.env.NEXT_PUBLIC_YOOKASSA_TEST_SHOP_ID }`;


// РАСКОМЕНТИРОВАТЬ, КОГДА БУДЕТ РЕАЛЬНЫЙ МАГАЗИН

// export const YOOKASSA_API_KEY =
//   process.env.NODE_ENV === 'production'
//     ? `${process.env.NEXT_PUBLIC_YOOKASSA_API_KEY}`
//     : `${process.env.NEXT_PUBLIC_YOOKASSA_TEST_API_KEY}`;


export const YOOKASSA_API_KEY = `${process.env.NEXT_PUBLIC_YOOKASSA_TEST_API_KEY}`;

export const YOOKASSA_PAYMENT_URL = 'https://api.yookassa.ru/v3/payments';
export const YOOKASSA_REFUND_URL = 'https://api.yookassa.ru/v3/refunds';

export const YOOKASSA_PAYMENT_RETURN_URL =
  process.env.NODE_ENV === 'production'
    ? 'http://91.197.98.105:3000/basket?section=PAID'
    : 'http://localhost:3000/basket?section=PAID';