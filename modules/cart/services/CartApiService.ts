import type { CommonType, PostType } from '@common/types';

import { API } from '@common/const';

import { ApiService } from '@common/services';

export class CartApiService {
  static async fetchList(ids: Array<string | number>) {
    const response = await ApiService.get(API.CLIENT.CART.LIST(), {
      params: { postIds: ids.join(',') },
    });

    return (await response.json()) as PostType.Card[];
  }

  static async fetchProposal(body: Array<string | number>) {
    const response = await ApiService.post(API.CLIENT.CART.PROPOSAL(), {
      body: JSON.stringify(body),
    });

    return (await response.json()) as CommonType.Proposal[];
  }
}
