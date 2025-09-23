import { API } from '@common/const';

import { ApiService } from '@common/services';

export class CartApiService {
  static async approveOrder(id: string | number) {
    await ApiService.post(API.CLIENT.CART.APPROVE_ORDER(id), {
      credentials: true,
    });
  }
}
