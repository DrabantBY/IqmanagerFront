import type { OrderType, SberType } from '@orders/types';

import { createWidget } from '@sber-ecom-core/sberpay-widget';

import { OrderApiService } from './OrderApiService';

export class OrderService {
  static loadList(params: OrderType.QueryParams) {
    return OrderApiService.fetchList(params);
  }

  static deleteList(ids: (number | string)[], autoReject: boolean = false) {
    return OrderApiService.deleteList(ids, autoReject);
  }

  static initTinkPay(orderId: string | number) {
    return OrderApiService.initTinkPay(orderId);
  }

  static async initSberPay(body: SberType.InitBody) {
    const { orderId: bankInvoiceId } = await OrderApiService.initSberPay(body);
    const widget = createWidget('PRODUCTION');

    widget.open({
      bankInvoiceId,
      backUrl: body.returnUrl,
    });
  }

  static upsertSberPay(orderId: string | number) {
    return OrderApiService.upsertSberPay(orderId);
  }
}
