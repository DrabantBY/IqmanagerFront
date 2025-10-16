export enum POST_TYPE_ENUM {
  SERVICES = 'SERVICES',
  RENT = 'RENT',
  TRANSPORT = 'TRANSPORT',
  PRODUCT = 'PRODUCT',
}

export const POST_TYPE_LIST = [
  { value: POST_TYPE_ENUM.SERVICES, label: 'услуги' },
  { value: POST_TYPE_ENUM.PRODUCT, label: 'продукт' },
  { value: POST_TYPE_ENUM.RENT, label: 'аренда' },
  { value: POST_TYPE_ENUM.TRANSPORT, label: 'транспорт' },
];
