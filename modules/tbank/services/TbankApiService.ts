import { API } from '@common/const';
import { ApiService } from '@common/services';

type PaymentDataType = {
  paymentId: string;
  paymentUrl: string;
};

export class TbankApiService {
  static async initPayment(id: string | number) {
    const params = { orderId: `${id}` };

    const response = await ApiService.post(API.CLIENT.TBANK.INIT(), {
      params,
      credentials: true,
    });

    return (await response.json()) as PaymentDataType;
  }
}
