import type { PostType } from '@common/types';

import type {
  POST_TYPE_ENUM,
  PAYMENT_TYPE_ENUM,
  DELIVERY_TYPE_ENUM,
} from '@common/enums';

import type { ORDER_STATUS_ENUM } from '@orders/enums';

export namespace OrderType {
  type Data = {
    id: number;
    id_post: number;

    name: string;
    image: string;
    blurImage: string;

    dateOrder: number;
    dateReject: number;
    dateEvent: number;
    dateEndEvent: number;
    duration: number;
    people: number;
    quantity: number;

    postType: POST_TYPE_ENUM;
    paymentType: PAYMENT_TYPE_ENUM;
    deliveryType: DELIVERY_TYPE_ENUM;
    status: ORDER_STATUS_ENUM;

    leftToPay: number;
    price: number;
    currency: string;
    priceDelivery: number;
    like: boolean;
    prepayment: number;

    country: string | null;
    region: string | null;
    city: string | null;
    address: string;
    address_post: string;

    extra: PostType.Extra[];
  };

  type List = {
    basket: Data[];
    size: number;
  };

  type QueryParams = Partial<{
    filter: ORDER_STATUS_ENUM;
    page: string;
    size: string;
    state: 'return' | 'success' | 'cancel';
    bankInvoiceId: string;
    orderNumber: string;
  }>;
}

export namespace SberType {
  type InitBody = {
    orderNumber: number | string;
    amount: number;
    features: string;
    returnUrl: string;
  };

  type InitResp = {
    errorCode: string;
    errorMessage: string;
    orderId: string;
    formUrl: string;
  };
}
