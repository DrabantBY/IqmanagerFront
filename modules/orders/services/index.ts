import type { OrderType } from '@orders/types';

import { OrderApiService } from './OrderApiService';

export class OrderService {
  static loadList(params: OrderType.QueryParams) {
    return OrderApiService.fetchList(params);
  }

  static deleteList(ids: number[], autoReject: boolean = true) {
    return OrderApiService.deleteList(ids, autoReject);
  }
}
