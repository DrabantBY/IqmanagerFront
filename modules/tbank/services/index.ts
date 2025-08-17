import { TbankApiService } from './TbankApiService';

export class TbankService {
  static openPayment(orderId: string | number) {
    return TbankApiService.initPayment(orderId);
  }
}
