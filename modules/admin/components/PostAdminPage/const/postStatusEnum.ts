export enum PostStatusEnum {
  MODERATION = 'ON_MODERATION',
  PUBLISHED = 'PUBLISHED',
  DELETED = 'DELETED',
  HIDDEN = 'HIDDEN',
  DENIED = 'DENIED',
}

export const POST_STATUS_LIST = Object.freeze([
  PostStatusEnum.MODERATION,
  PostStatusEnum.PUBLISHED,
  PostStatusEnum.DELETED,
  PostStatusEnum.HIDDEN,
  PostStatusEnum.DENIED,
]);
