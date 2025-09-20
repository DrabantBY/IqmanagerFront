export enum POST_PAYMENT_ENUM {
  FIX = 'FIX',
  PEOPLE = 'PEOPLE',
  HOURS = 'HOURS',
  MIX = 'HOURS_AND_FIX',
}

export const POST_PAYMENT_LIST = [
  { value: POST_PAYMENT_ENUM.FIX, label: 'фиксированная' },
  { value: POST_PAYMENT_ENUM.PEOPLE, label: 'за человека' },
  { value: POST_PAYMENT_ENUM.HOURS, label: 'почасовая' },
  { value: POST_PAYMENT_ENUM.MIX, label: 'почасовая + фиксированная' },
];
