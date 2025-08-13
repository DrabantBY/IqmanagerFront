import { TbankApiService } from './TbankApiService';

export class TbankService {
  static openPayment(orderId: string | number) {
    return TbankApiService.initPayment(orderId);
  }

  static closePayment(orderId: string | number) {
    return TbankApiService.postPayment(orderId);
  }
}
