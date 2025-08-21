export interface getAllOrdersParamsI {
  page: number;
  size: number;
}

export interface ServerOrdersResponse {
  orderElements: OrderI[];
  size: number;
}

export interface OrderI {
  id: number;
  eventTitle: string;
  client: string;
  email: string;
  phone: string;
  orderPrice: string;
  dateOrder: string;
  statusOrder: string;
  performerPhone: string;
}

export enum OrderStatusEnum {
  WAITING_PERFORMER = 'Ждет ответа исполнителя',
  WAITING_PAYMENT = 'Ожидание оплаты',
  ADVANCE_PAID = 'Внесен аванс, ожидание полной оплаты',
  WAITING_EXECUTION = 'Ожидает исполнения, заказ полностью оплачен',
  EXECUTED = 'Исполнено',
  EXECUTED_REVIEWED = 'Исполнено и проверено',
  CANCELLED_ADVANCE_OVERDUE = 'Просрочена оплата после внесения аванса',
  CANCELLED_NOT_PAID = 'Не были внесены аванс или полная стоимость',
  CANCELLED_BY_PERFORMER = 'Отказано исполнителем',
  REFUND_REQUESTED = 'Подана заявка на возврат средств',
}
