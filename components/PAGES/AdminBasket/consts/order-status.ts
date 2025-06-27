import { OrderStatusEnum } from "components/PAGES/Basket/BasketPageContainer";

export enum AdminOrderStatus {
  WAITING_PERFORMER   = 'WAITING_PERFORMER',
  WAITING_PAYMENT     = 'WAITING_PAYMENT',
  ADVANCE_PAID        = 'ADVANCE_PAID',
  WAITING_EXECUTION   = 'WAITING_EXECUTION',
  EXECUTED            = 'EXECUTED',
  CANCELLED           = 'CANCELLED',
  REFUND              = 'REFUND',
}


export const TAB_FILTERS = {
  ALL: [
    OrderStatusEnum.WAITING_EXECUTION,
    OrderStatusEnum.WAITING_PAYMENT,
    OrderStatusEnum.WAITING_PERFORMER,
    OrderStatusEnum.ADVANCE_PAID,
    OrderStatusEnum.CANCELLED_ADVANCE_OVERDUE,
    OrderStatusEnum.REFUND_REQUESTED,
  ],

  RECENT: [
    OrderStatusEnum.WAITING_PERFORMER,
    OrderStatusEnum.WAITING_PAYMENT,
    OrderStatusEnum.ADVANCE_PAID,
    OrderStatusEnum.WAITING_EXECUTION,
  ],

  EXECUTED: [
    OrderStatusEnum.EXECUTED,
    OrderStatusEnum.EXECUTED_REVIEWED,
  ],

  CANCELED: [
    OrderStatusEnum.CANCELLED_ADVANCE_OVERDUE,
    OrderStatusEnum.CANCELLED_NOT_PAID,
    OrderStatusEnum.CANCELLED_BY_PERFORMER,
  ],

  REFUND: [
    OrderStatusEnum.REFUND_REQUESTED,
  ],

  PAID: [
    OrderStatusEnum.ADVANCE_PAID,
    OrderStatusEnum.WAITING_EXECUTION,
  ],
} as const;

