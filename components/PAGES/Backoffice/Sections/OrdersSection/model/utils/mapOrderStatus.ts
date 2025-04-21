import { OrderStatusEnum } from '../../../../../Basket/BasketPageContainer';
import { TakeOrderStatus } from '../types/performerOrders';

export const mapOrderStatus = (status: OrderStatusEnum) => {
  switch (status) {
    case OrderStatusEnum.ADVANCE_PAID:
      return 'Внесен аванс, ожидание полной оплаты';
    case OrderStatusEnum.CANCELLED_ADVANCE_OVERDUE:
      return 'Просрочена оплата после внесения аванса';
    case OrderStatusEnum.CANCELLED_BY_PERFORMER:
      return 'Отказано исполнителем';
    case OrderStatusEnum.CANCELLED_NOT_PAID:
      return 'Не были внесены аванс или полная стоимость';
    case OrderStatusEnum.EXECUTED:
      return 'Исполнено';
    case OrderStatusEnum.EXECUTED_REVIEWED:
      return 'Исполнено, отзыв оставлен';
    case OrderStatusEnum.REFUND_REQUESTED:
      return 'Подана заявка на возврат средств';
    case OrderStatusEnum.WAITING_EXECUTION:
      return 'Ожидает исполнения';
    case OrderStatusEnum.WAITING_PERFORMER:
      return 'Ждет ответа исполнителя';
    case OrderStatusEnum.WAITING_PAYMENT:
      return 'Ожидание оплаты';
    default:
      return '';
  }
};

export const mapOrderToTakeOrderStatusNumber = (status: TakeOrderStatus) => {
  switch (status) {
    case 'NOT_FULLY_OCCUPIED':
      return 1;
    case 'BUSY':
      return 2;
    case 'CANCELLED_BY_PERFORMER':
      return 3;
    case 'EXECUTED':
      return 4;
    default:
      return 1;
  }
};
