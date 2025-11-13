import type { OrderType, SberType } from '@orders/types';

import { API, DEFAULT_QUANTITY } from '@common/const';
import { ApiService } from '@common/services';

export class OrderApiService {
  static async fetchList(data: OrderType.QueryParams) {
    const params = { ...data };
    params.page = `${(Number(params.page) || 1) - 1}`;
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

  static async initTinkPay(id: string | number) {
    const response = await ApiService.post(
      API.CLIENT.ORDERS.PAYMENT.TINK.INIT(),
      {
        params: { orderId: `${id}` },
        credentials: true,
      },
    );

    return (await response.json()) as {
      paymentId: string;
      paymentUrl: string;
    };
  }

  static async initSberPay(body: SberType.InitBody) {
    const response = await ApiService.post(
      API.CLIENT.ORDERS.PAYMENT.SBER.INIT(),
      {
        body: JSON.stringify(body),
        credentials: true,
      },
    );

    return (await response.json()) as SberType.InitResp;
  }

  static async upsertSberPay(orderId: string | number) {
    await ApiService.post(API.CLIENT.ORDERS.PAYMENT.SBER.UPSERT(), {
      body: JSON.stringify({ orderId }),
      credentials: true,
    });
  }
}
