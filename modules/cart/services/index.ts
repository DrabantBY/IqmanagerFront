import { CartApiService } from './CartApiService';

export class CartService {
  static approveOrder(id: string | number) {
    return CartApiService.approveOrder(id);
  }
}
