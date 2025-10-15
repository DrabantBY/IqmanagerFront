export enum ORDER_STATUS_ENUM {
  USER = 'WAITING_USER',

  /** Ждет ответа исполнителя */
  PERFORMER = 'WAITING_PERFORMER',

  /** Ожидание оплаты */
  PAYMENT = 'WAITING_PAYMENT',

  /** Внесен аванс, ожидание полной оплаты*/
  PAID = 'ADVANCE_PAID',

  /** Ожидает исполнения, заказ полность оплачен */
  EXECUTION = 'WAITING_EXECUTION',

  /** Исполнено */
  EXECUTED = 'EXECUTED',

  /** выполнено, отзыв оставлен*/
  REVIEWED = 'EXECUTED_REVIEWED',

  /** Просрочена оплата после внесения аванса */
  OVERDUE = 'CANCELLED_ADVANCE_OVERDUE',

  /** Небыли внесены аванс или полныя стоимость*/
  NOT_PAID = 'CANCELLED_NOT_PAID',

  /** Отказано исполнителем */
  CANCELLED = 'CANCELLED_BY_PERFORMER',

  /** Подана заявка на возврат средств */
  REFUND = 'REFUND_REQUESTED',
}

export const ORDER_STATUS_LIST = [
  ORDER_STATUS_ENUM.USER,
  ORDER_STATUS_ENUM.PERFORMER,
  ORDER_STATUS_ENUM.PAYMENT,
  ORDER_STATUS_ENUM.PAID,
  ORDER_STATUS_ENUM.EXECUTION,
  ORDER_STATUS_ENUM.EXECUTED,
  ORDER_STATUS_ENUM.REVIEWED,
  ORDER_STATUS_ENUM.OVERDUE,
  ORDER_STATUS_ENUM.NOT_PAID,
  ORDER_STATUS_ENUM.CANCELLED,
  ORDER_STATUS_ENUM.REFUND,
];
