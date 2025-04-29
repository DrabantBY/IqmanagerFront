import { CalendarStatusEnum } from '../../../../../../Modal/OrderModal/Forms/TimeSelectionForm/TimeSelectionForm';

export const mockEvents: CalendarEvent[] = [
  {
    id: 1876,
    beginDate: '2024-09-22T00:00:00Z',
    endDate: '2024-06-13T00:00:00Z',
    changePrice: 50,
    status: 'DAY_OFF',
    used: 0,
  },
  {
    id: 1877,
    beginDate: '2024-08-31T00:00:00Z',
    endDate: '2024-08-31T00:00:00Z',
    changePrice: 0,
    status: 'BUSY',
    used: 0,
  },
  {
    id: 1878,
    beginDate: '2024-08-18T20:08:00Z',
    endDate: '2024-08-18T00:00:00Z',
    changePrice: 0,
    status: 'NOT_FULLY_OCCUPIED',
    used: 0,
  },
  {
    id: 1879,
    beginDate: '2024-08-25T20:08:00Z',
    endDate: '2024-08-18T00:00:00Z',
    changePrice: 0,
    status: 'CONSIDERATION_OF_ORDER',
    used: 0,
  },
];

export interface NewEventData {
  status: CalendarStatusEnum;
  changePrice: number;
  beginDate: string;
  endDate: string;
}

export interface CalendarEvent {
  id: number;
  status: keyof typeof CalendarStatusEnum;
  changePrice: number;
  beginDate: string;
  endDate: string;
  used: number;
}

export interface CalendarEventResponse {
  calendar: CalendarEvent[];
  size: number;
}

export interface TransformedCalendarEvent {
  id: number;
  status: string;
  changePrice: string;
  beginDate: string;
  endDate: string;
  time: string;
  used: number;
  actionType: string;
}

export type CalendarDayStatus =
  | 'Готов к работе'
  | 'Выходной'
  | 'Занят мероприятием не полностью'
  | 'Занят мероприятием'
  | 'На рассмотрении заказа';
