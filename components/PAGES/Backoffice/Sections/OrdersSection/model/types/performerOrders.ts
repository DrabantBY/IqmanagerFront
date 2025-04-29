import {
  DeliveryTypes,
  ExtraType,
} from '../../../../../../../store/Posts/postByIdSlice';
import { CurrencyEnum } from '../../../../../../../utils/currency/getCurrencyIcon';
import { OrderStatusEnum } from '../../../../../Basket/BasketPageContainer';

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
  deliveryType: DeliveryTypes;
  id_post: number;
  fullNameClient: string;
  phoneClient: string;
  eventTitle: string;
  comment: string;
  priceDelivery: number;
  currency: CurrencyEnum;
  extra: ExtraType[];
  postName: string;
}

export interface PerformerOrders {
  orders: Order[];
}

export type TakeOrderStatus =
  | 'NOT_FULLY_OCCUPIED'
  | 'BUSY'
  | 'CANCELLED_BY_PERFORMER'
  | 'WAITING_PAYMENT'
  | 'EXECUTED';
