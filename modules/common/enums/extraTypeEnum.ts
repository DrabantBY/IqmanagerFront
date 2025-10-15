export enum EXTRA_TYPE_ENUM {
  SINGLE = 'SELECT_SINGLE',
  MULTIPLE = 'SELECT_MULTIPLE',
}

export const EXTRA_TYPE_LIST = [
  { value: EXTRA_TYPE_ENUM.SINGLE, label: 'single' },
  { value: EXTRA_TYPE_ENUM.MULTIPLE, label: 'multiple' },
];
