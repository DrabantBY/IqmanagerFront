import { CalendarStatusEnum } from '../../../../../../Modal/OrderModal/Forms/TimeSelectionForm/TimeSelectionForm';
import { DateType } from '../../../../../../Modal/OrderModal/OrderContent';
import { CalendarDayStatus, CalendarEvent } from '../types/calendarEventTypes';

export const transformEventStatus = (
  event: CalendarEvent,
): CalendarDayStatus => {
  if (
    event.status === CalendarStatusEnum.PRICE_DOWN ||
    event.status === CalendarStatusEnum.PRICE_UP ||
    event.status === CalendarStatusEnum.PRICE_DOWN_FOR_AGENT
  ) {
    return 'Готов к работе';
  }
  if (event.status === CalendarStatusEnum.DAY_OFF) {
    return 'Выходной';
  }
  if (event.status === CalendarStatusEnum.NOT_FULLY_OCCUPIED) {
    return 'Занят мероприятием не полностью';
  }

  if (event.status === CalendarStatusEnum.BUSY) {
    return 'Занят мероприятием';
  }

  if (event.status === CalendarStatusEnum.CONSIDERATION_OF_ORDER) {
    return 'На рассмотрении заказа';
  }

  return 'Готов к работе';
};

export const getTimeOff = (event: CalendarEvent) => {
  const beginTime = new Date(event.beginDate).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
  // const beginTime = new Date(event.beginDate).toTimeString();

  const endTime = new Date(event.endDate).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
  // const endTime = new Date(event.endDate).toTimeString();
  return `${beginTime}-${endTime}`;
};

export const getTypeAction = (event) => {
  if (
    event.status === CalendarStatusEnum.PRICE_DOWN ||
    event.status === CalendarStatusEnum.PRICE_UP ||
    event.status === CalendarStatusEnum.PRICE_DOWN_FOR_AGENT
  ) {
    return 'Изменение цены';
  } else {
    return 'Ограничения по времени';
  }
};

export const mapDatesToStatusClassName = (
  date: DateType,
  dates: {
    date: string;
    status: CalendarDayStatus;
  }[],
) => {
  if (date.year === null || date.month === null || date.date === null) {
    return '';
  }

  const dateStr = new Date(
    date.year,
    date.month,
    date.date,
  ).toLocaleDateString();

  const isDateWithStatus = dates
    ?.map((item: { date: string; status: CalendarDayStatus }) => item.date)
    .includes(new Date(date.year, date.month, date.date).toLocaleDateString());

  const status = isDateWithStatus
    ? (dates.find(
        (item) =>
          item.date ===
          new Date(date.year!, date.month!, date.date!).toLocaleDateString(),
      )?.status ?? '')
    : '';

  switch (status) {
    case 'Выходной':
      return 'bg-iqBlue text-white';
    case 'Занят мероприятием':
      return 'pointer-events-none bg-iqRed text-white';
    case 'Занят мероприятием не полностью':
      return 'bg-iqYellow text-white';
    case 'Готов к работе':
      return 'bg-iqGreen text-white';
    case 'На рассмотрении заказа':
      return 'bg-iqLightGreen text-white';
    default:
      return '';
  }
};

const transformChangePriceStatus = (status: string) => {
  if (status === 'PRICE_DOWN') {
    return 'Снижение цены на';
  }
  if (status === 'PRICE_UP') {
    return 'Увеличение цены на';
  }
  if (status === 'PRICE_DOWN_FOR_AGENT') {
    return 'Снижение цены для агентов на';
  }
};

export const transformEvents = (events: CalendarEvent[]) => {
  const transformedEvents = events.map((event) => {
    const transformEvent = {
      id: event.id,
      status: transformEventStatus(event),
      changePrice:
        event.changePrice === 0
          ? '-'
          : `${transformChangePriceStatus(event.status)} ${event.changePrice}%`,
      beginDate: new Date(event.beginDate).toLocaleDateString(),
      endDate: event.endDate,
      time: getTimeOff(event),
      used: event.used,
      actionType: getTypeAction(event),
    };
    return transformEvent;
  });
  return transformedEvents;
};
