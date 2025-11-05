import { CurrencyEnum } from '../../../utils/currency/getCurrencyIcon';
import {
  DELIVERY_TYPE_ENUM,
  EXTRA_TYPE_ENUM,
  PAYMENT_TYPE_ENUM,
  POST_TYPE_ENUM,
} from '@common/enums';
import { PostType } from '@common/types';

export interface IBasketItem {
  id: number;
  image: string;
  blurImage: string;
  leftToPay: number;
  dateEvent: number;
  dateOrder: number;
  dateReject: number;
  duration: number;
  people: number;
  quantity: number;
  status: OrderStatusEnum;
  address: string;
  id_post: number;
  name: string;
  price: number;
  priceDelivery: number;
  like: boolean;
  address_post: string;
  postType: POST_TYPE_ENUM;
  paymentType: PAYMENT_TYPE_ENUM;
  prepayment: number;
  deliveryType: DELIVERY_TYPE_ENUM;
  country: string;
  region: string;
  city: string;
  extra: PostType.Extra[];
  currency: CurrencyEnum;
}

export interface IOrderItem {
  idPost: number;
  dateEvent: number;
  duration: number;
  people: number;
  address: string;
  eventTitle: string;
  comment: string;
  quantity: number;
  extra: {
    title: string;
    type: EXTRA_TYPE_ENUM;
    idRatesAndService: number[];
  }[];
}

export enum OrderStatusEnum {
  /** Ждет ответа исполнителя */
  WAITING_PERFORMER = 'WAITING_PERFORMER',

  /** Ожидание оплаты */
  WAITING_PAYMENT = 'WAITING_PAYMENT',

  /** Внесен аванс, ожидание полной оплаты*/
  ADVANCE_PAID = 'ADVANCE_PAID',

  /** Ожидает исполнения, заказ полность оплачен */
  WAITING_EXECUTION = 'WAITING_EXECUTION',

  /** Исполнено */
  EXECUTED = 'EXECUTED',

  /** выполнено, отзыв оставлен*/
  EXECUTED_REVIEWED = 'EXECUTED_REVIEWED',

  /** Просрочена оплата после внесения аванса */
  CANCELLED_ADVANCE_OVERDUE = 'CANCELLED_ADVANCE_OVERDUE',

  /** Небыли внесены аванс или полныя стоимость*/
  CANCELLED_NOT_PAID = 'CANCELLED_NOT_PAID',

  /** Отказано исполнителем */
  CANCELLED_BY_PERFORMER = 'CANCELLED_BY_PERFORMER',

  /** Подана заявка на возврат средств */
  REFUND_REQUESTED = 'REFUND_REQUESTED',
}
