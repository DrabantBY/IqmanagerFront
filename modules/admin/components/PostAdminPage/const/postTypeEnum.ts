export enum PostTypeEnum {
  SERVICES = 'SERVICES',
  RENT = 'RENT',
  TRANSPORT = 'TRANSPORT',
  PRODUCT = 'PRODUCT',
}

export const POST_TYPE_LIST = [
  { value: PostTypeEnum.SERVICES, label: 'услуги' },
  { value: PostTypeEnum.PRODUCT, label: 'продукт' },
  { value: PostTypeEnum.RENT, label: 'аренда' },
  { value: PostTypeEnum.TRANSPORT, label: 'транспорт' },
];
