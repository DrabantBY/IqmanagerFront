export enum PAYMENT_TYPE_ENUM {
  FIX = 'FIX',
  PEOPLE = 'PEOPLE',
  HOURS = 'HOURS',
  MIX = 'HOURS_AND_FIX',
}

export const PAYMENT_TYPE_LIST = [
  { value: PAYMENT_TYPE_ENUM.FIX, label: 'фиксированная' },
  { value: PAYMENT_TYPE_ENUM.PEOPLE, label: 'за человека' },
  { value: PAYMENT_TYPE_ENUM.HOURS, label: 'почасовая' },
  { value: PAYMENT_TYPE_ENUM.MIX, label: 'почасовая + фиксированная' },
];
