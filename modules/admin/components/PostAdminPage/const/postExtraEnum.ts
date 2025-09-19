export enum PostExtraEnum {
  SINGLE = 'SELECT_SINGLE',
  MULTIPLE = 'SELECT_MULTIPLE',
}

export const EXTRA_TYPE_LIST = Object.freeze([
  PostExtraEnum.SINGLE,
  PostExtraEnum.MULTIPLE,
]);
