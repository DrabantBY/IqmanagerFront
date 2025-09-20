export enum POST_STATUS_ENUM {
  MODERATION = 'ON_MODERATION',
  PUBLISHED = 'PUBLISHED',
  DELETED = 'DELETED',
  HIDDEN = 'HIDDEN',
  DENIED = 'DENIED',
}

export const POST_STATUS_LIST = [
  { value: POST_STATUS_ENUM.MODERATION, label: 'модерация' },
  { value: POST_STATUS_ENUM.PUBLISHED, label: 'опубликовано' },
  { value: POST_STATUS_ENUM.DELETED, label: 'удалено' },
  { value: POST_STATUS_ENUM.HIDDEN, label: 'скрыто' },
  { value: POST_STATUS_ENUM.DENIED, label: 'отклонено' },
];
