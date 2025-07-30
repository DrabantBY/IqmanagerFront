import { OrdersApiService } from '@orders/services';

export class OrdersService {
  static deleteList(ids: number[], reject: boolean = true): Promise<Response> {
    return OrdersApiService.deleteList(ids, reject);
  }
}
