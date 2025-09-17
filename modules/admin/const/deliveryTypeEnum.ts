export enum DeliveryTypeEnum {
  NONE = 'NO_DELIVERY',
  FREE = 'FREE_UNLIMITED',
  FREE_PER_KM = 'FREE_LIMITED_KILOMETER',
  FREE_FIXED = 'FREE_LIMITED_FIXED',
  PER_KM = 'PER_KILOMETER',
  FIXED = 'FIXED',
  FIXED_PER_KM = 'FIXED_AND_PER_KILOMETER',
  FIXED_MIX = 'FIXED_PLUS_FIXED',
}

export const DELIVERY_TYPE_LIST = Object.freeze([
  DeliveryTypeEnum.NONE,
  DeliveryTypeEnum.FREE,
  DeliveryTypeEnum.FREE_PER_KM,
  DeliveryTypeEnum.FREE_FIXED,
  DeliveryTypeEnum.PER_KM,
  DeliveryTypeEnum.FIXED,
  DeliveryTypeEnum.FIXED_PER_KM,
  DeliveryTypeEnum.FIXED_MIX,
]);
