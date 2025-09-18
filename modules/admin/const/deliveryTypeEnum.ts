export enum DeliveryTypeEnum {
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
  { value: DeliveryTypeEnum.NONE, label: 'без доставки' },
  { value: DeliveryTypeEnum.FREE, label: 'бесплатная' },
  {
    value: DeliveryTypeEnum.FREE_PER_KM,
    label: 'покилометровая вне радиуса бесплатной',
  },
  {
    value: DeliveryTypeEnum.FREE_FIXED,
    label: 'фиксированная вне радиуса бесплатной',
  },
  { value: DeliveryTypeEnum.PER_KM, label: 'покилометровая' },
  { value: DeliveryTypeEnum.FIXED, label: 'фиксированная' },
  {
    value: DeliveryTypeEnum.FIXED_PER_KM,
    label: 'фиксированная + покилометровая',
  },
  {
    value: DeliveryTypeEnum.FIXED_SUM,
    label: 'фиксированная в пределах радиуса + вне радиуса',
  },
];
