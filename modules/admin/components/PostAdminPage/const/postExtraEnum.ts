export enum POST_EXTRA_ENUM {
  SINGLE = 'SELECT_SINGLE',
  MULTIPLE = 'SELECT_MULTIPLE',
}

export const EXTRA_TYPE_LIST = [
  { value: POST_EXTRA_ENUM.SINGLE, label: 'single' },
  { value: POST_EXTRA_ENUM.MULTIPLE, label: 'multiple' },
];
