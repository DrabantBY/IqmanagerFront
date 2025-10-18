import type { OrderType } from '@orders/types';

import { API, DEFAULT_PAGE, DEFAULT_QUANTITY } from '@common/const';
import { ApiService } from '@common/services';

export class OrderApiService {
  static async fetchList(data: OrderType.QueryParams) {
    const params = { ...data };
    params.page ??= `${DEFAULT_PAGE}`;
    params.size ??= `${DEFAULT_QUANTITY}`;

    const response = await ApiService.get(API.CLIENT.ORDERS.LIST(), {
      params,
      credentials: true,
    });

    return (await response.json()) as OrderType.List;
  }

  static async deleteList(
    ids: (number | string)[],
    autoReject: boolean = false,
  ) {
    await ApiService.delete(API.CLIENT.ORDERS.DELETE(), {
      params: { autoReject: `${autoReject}` },
      body: JSON.stringify(ids),
    });
  }

  static async approveOne(id: string | number) {
    await ApiService.post(API.CLIENT.ORDERS.APPROVE(id), {
      credentials: true,
    });
  }
}
