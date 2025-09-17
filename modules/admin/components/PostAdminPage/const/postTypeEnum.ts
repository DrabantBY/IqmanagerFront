export enum PostTypeEnum {
  SERVICES = 'SERVICES',
  RENT = 'RENT',
  TRANSPORT = 'TRANSPORT',
  PRODUCT = 'PRODUCT',
}

export const POST_TYPE_LIST = Object.freeze([
  PostTypeEnum.SERVICES,
  PostTypeEnum.PRODUCT,
  PostTypeEnum.RENT,
  PostTypeEnum.TRANSPORT,
]);
