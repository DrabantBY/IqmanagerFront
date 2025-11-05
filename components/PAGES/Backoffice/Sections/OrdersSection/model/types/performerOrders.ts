import { CurrencyEnum } from '../../../../../../../utils/currency/getCurrencyIcon';
import { OrderStatusEnum } from '../../../../../Basket/BasketPageContainer';
import type { DELIVERY_TYPE_ENUM } from '@common/enums';
import type { PostType } from '@common/types';

export interface Order {
  id: number;
  image: string;
  dateOrder: string;
  leftToPay: number;
  blurImage: string;
  dateEvent: string;
  duration: number;
  people: number;
  quantity: number;
  status: OrderStatusEnum;
  address: string;
  deliveryType: DELIVERY_TYPE_ENUM;
  id_post: number;
  fullNameClient: string;
  phoneClient: string;
  eventTitle: string;
  comment: string;
  priceDelivery: number;
  currency: CurrencyEnum;
  extra: PostType.Extra[];
  postName: string;
}

export type TakeOrderStatus =
  | 'NOT_FULLY_OCCUPIED'
  | 'BUSY'
  | 'CANCELLED_BY_PERFORMER'
  | 'WAITING_PAYMENT'
  | 'EXECUTED';
