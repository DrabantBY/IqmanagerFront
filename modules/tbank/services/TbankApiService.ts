import { CLIENT_SERVER_BASE } from 'consts/url';

type PaymentDataType = {
  paymentId: string;
  paymentUrl: string;
};

export class TbankApiService {
  static async initPayment(orderId: string | number) {
    const response = await fetch(
      `${CLIENT_SERVER_BASE}/api/tbank/init?orderId=${orderId}`,
      {
        method: 'POST',
        credentials: 'include',
      },
    );

    return (await response.json()) as PaymentDataType;
  }
}
