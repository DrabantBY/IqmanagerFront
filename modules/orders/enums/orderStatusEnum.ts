export enum ORDER_STATUS_ENUM {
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

export const ORDER_STATUS_WAIT = new Set([
  ORDER_STATUS_ENUM.PERFORMER,
  ORDER_STATUS_ENUM.PAYMENT,
  ORDER_STATUS_ENUM.PAID,
]);

export const ORDER_STATUS_KEYS = {
  [ORDER_STATUS_ENUM.PERFORMER]: 'ожидает исполнителя',
  [ORDER_STATUS_ENUM.PAYMENT]: 'ожидает оплаты',
  [ORDER_STATUS_ENUM.EXECUTION]: 'оплачен и ожидает исполнения',
  [ORDER_STATUS_ENUM.EXECUTED]: 'исполнен',
  [ORDER_STATUS_ENUM.CANCELLED]: 'отклонен исполнителем',
  [ORDER_STATUS_ENUM.NOT_PAID]: 'не оплачен',
  success: ORDER_STATUS_ENUM.EXECUTION,
  return: ORDER_STATUS_ENUM.PAYMENT,
  cancel: ORDER_STATUS_ENUM.NOT_PAID,
};

export const ORDER_STATUS_LIST = [
  ORDER_STATUS_ENUM.PERFORMER,
  ORDER_STATUS_ENUM.PAYMENT,
  ORDER_STATUS_ENUM.EXECUTION,
  ORDER_STATUS_ENUM.EXECUTED,
  ORDER_STATUS_ENUM.CANCELLED,
  ORDER_STATUS_ENUM.NOT_PAID,
];

// export const ORDER_STATUS_FILTERS = {
//   cancelled: [
//     ORDER_STATUS_ENUM.OVERDUE,
//     ORDER_STATUS_ENUM.NOT_PAID,
//     ORDER_STATUS_ENUM.CANCELLED,
//   ],
//   executed: [ORDER_STATUS_ENUM.EXECUTED, ORDER_STATUS_ENUM.REVIEWED],
//
//   paid: [ORDER_STATUS_ENUM.EXECUTION],
//
//   waiting: [ORDER_STATUS_ENUM.PAYMENT, ORDER_STATUS_ENUM.PERFORMER],
// };
