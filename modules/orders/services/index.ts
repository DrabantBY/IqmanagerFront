import { OrdersApiService } from './OrdersApiService';

export class OrdersService {
  static deleteList(ids: number[], reject: boolean = true) {
    return OrdersApiService.deleteList(ids, reject);
  }
}
