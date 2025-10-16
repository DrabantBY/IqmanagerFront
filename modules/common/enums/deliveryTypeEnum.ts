export enum DELIVERY_TYPE_ENUM {
  NONE = 'NO_DELIVERY',
  FREE = 'FREE_UNLIMITED',
  FREE_PER_KM = 'FREE_LIMITED_KILOMETER',
  FREE_FIXED = 'FREE_LIMITED_FIXED',
  PER_KM = 'PER_KILOMETER',
  FIXED = 'FIXED',
  FIXED_PER_KM = 'FIXED_AND_PER_KILOMETER',
  FIXED_SUM = 'FIXED_PLUS_FIXED',
}

export const DELIVERY_TYPE_LIST = [
  { value: DELIVERY_TYPE_ENUM.NONE, label: 'без доставки' },
  { value: DELIVERY_TYPE_ENUM.FREE, label: 'бесплатная' },
  {
    value: DELIVERY_TYPE_ENUM.FREE_PER_KM,
    label: 'покилометровая вне радиуса бесплатной',
  },
  {
    value: DELIVERY_TYPE_ENUM.FREE_FIXED,
    label: 'фиксированная вне радиуса бесплатной',
  },
  { value: DELIVERY_TYPE_ENUM.PER_KM, label: 'покилометровая' },
  { value: DELIVERY_TYPE_ENUM.FIXED, label: 'фиксированная' },
  {
    value: DELIVERY_TYPE_ENUM.FIXED_PER_KM,
    label: 'фиксированная + покилометровая',
  },
  {
    value: DELIVERY_TYPE_ENUM.FIXED_SUM,
    label: 'фиксированная в пределах радиуса + вне радиуса',
  },
];
