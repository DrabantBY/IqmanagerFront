export enum PostPaymentEnum {
  FIX = 'FIX',
  PEOPLE = 'PEOPLE',
  HOURS = 'HOURS',
  MIX = 'HOURS_AND_FIX',
}

export const POST_PAYMENT_LIST = [
  { value: PostPaymentEnum.FIX, label: 'фиксированная' },
  { value: PostPaymentEnum.PEOPLE, label: 'за человека' },
  { value: PostPaymentEnum.HOURS, label: 'почасовая' },
  { value: PostPaymentEnum.MIX, label: 'почасовая + фиксированная' },
];
