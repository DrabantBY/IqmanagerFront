export enum CalendarTypeEnum {
  GENERAL = 'GENERAL',
  POST_SINGLE = 'POST_SINGLE',
}

export const CALENDAR_TYPE_LIST = [
  { value: CalendarTypeEnum.GENERAL, label: 'основной' },
  { value: CalendarTypeEnum.POST_SINGLE, label: 'специальный' },
];
