import type { CommonType } from '@common/types';

import { API } from '@common/const';

import { ApiService } from '@common/services';

export class CartApiService {
  static async fetchList(ids: Array<string | number>) {
    const response = await ApiService.get(API.CLIENT.CART.LIST(), {
      params: { postIds: ids.join(',') },
    });

    return (await response.json()) as CommonType.Post[];
  }
}
