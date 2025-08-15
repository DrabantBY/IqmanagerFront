import { CLIENT_SERVER_BASE } from 'consts/url';

type PaymentDataType = {
  paymentId: string;
  paymentUrl: string;
  errorCode?: string;
};

type PaymentStateType = {
  Success: boolean;
  ErrorCode: string;
  Message: string;
  TerminalKey: string;
  Status: string;
  PaymentId: string;
  OrderId: number;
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

  static async postPayment(orderId: string | number) {
    const response = await fetch(
      `${CLIENT_SERVER_BASE}/api/tbank/payState?orderId=${orderId}`,
      {
        method: 'POST',
        credentials: 'include',
      },
    );

    return (await response.json()) as PaymentStateType;
  }
}
