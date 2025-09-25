import { API } from '@common/const';

import { ApiService } from '@common/services';

export class CartApiService {
  static async approveOrder(id: string | number) {
    await ApiService.post(API.CLIENT.CART.APPROVE_ORDER(id), {
      credentials: true,
    });
  }

  static async deleteList(ids: Array<string | number>) {
    await ApiService.delete(API.CLIENT.CART.DELETE_LIST(), {
      credentials: true,
      body: JSON.stringify(ids),
    });
  }
}
