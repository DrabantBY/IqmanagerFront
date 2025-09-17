export enum PostPaymentEnum {
  FIX = 'FIX',
  PEOPLE = 'PEOPLE',
  HOURS = 'HOURS',
  MIX = 'HOURS_AND_FIX',
}

export const POST_PAYMENT_LIST = Object.freeze([
  PostPaymentEnum.FIX,
  PostPaymentEnum.PEOPLE,
  PostPaymentEnum.HOURS,
  PostPaymentEnum.MIX,
]);
