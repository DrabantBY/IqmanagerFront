import { CartApiService } from './CartApiService';

export class CartService {
  static approveOrder(id: string | number) {
    return CartApiService.approveOrder(id);
  }

  static deleteOrders(ids: Array<string | number>) {
    return CartApiService.deleteList(ids);
  }
}
