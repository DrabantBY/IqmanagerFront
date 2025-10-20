import type { OrderType } from '@orders/types';

import { OrderApiService } from './OrderApiService';

export class OrderService {
  static loadList(params: OrderType.QueryParams) {
    return OrderApiService.fetchList(params);
  }

  static deleteList(ids: (number | string)[], autoReject: boolean = false) {
    return OrderApiService.deleteList(ids, autoReject);
  }

  static payTinkoff(orderId: string | number) {
    return OrderApiService.payTinkoff(orderId);
  }
}
