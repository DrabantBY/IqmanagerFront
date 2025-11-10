import { STATUS_TYPE_ENUM } from '@common/enums';

export const POST_STATUS_LIST = [
  { value: STATUS_TYPE_ENUM.MODERATION, label: 'модерация' },
  { value: STATUS_TYPE_ENUM.PUBLISHED, label: 'опубликовано' },
  { value: STATUS_TYPE_ENUM.DELETED, label: 'удалено' },
  { value: STATUS_TYPE_ENUM.HIDDEN, label: 'скрыто' },
  { value: STATUS_TYPE_ENUM.DENIED, label: 'отклонено' },
];
