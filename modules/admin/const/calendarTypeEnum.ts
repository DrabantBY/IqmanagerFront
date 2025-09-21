export enum CALENDAR_TYPE_ENUM {
  GENERAL = 'GENERAL',
  POST_SINGLE = 'POST_SINGLE',
}

export const CALENDAR_TYPE_LIST = [
  { value: CALENDAR_TYPE_ENUM.GENERAL, label: 'основной' },
  { value: CALENDAR_TYPE_ENUM.POST_SINGLE, label: 'специальный' },
];
