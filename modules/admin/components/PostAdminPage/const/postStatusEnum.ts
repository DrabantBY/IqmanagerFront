export enum PostStatusEnum {
  MODERATION = 'ON_MODERATION',
  PUBLISHED = 'PUBLISHED',
  DELETED = 'DELETED',
  HIDDEN = 'HIDDEN',
  DENIED = 'DENIED',
}

export const POST_STATUS_LIST = [
  { value: '', label: 'не выбрано' },
  { value: PostStatusEnum.MODERATION, label: 'Модерация' },
  { value: PostStatusEnum.PUBLISHED, label: 'Опубликовано' },
  { value: PostStatusEnum.DELETED, label: 'Удалено' },
  { value: PostStatusEnum.HIDDEN, label: 'Скрыто' },
  { value: PostStatusEnum.DENIED, label: 'Отклонено' },
];
