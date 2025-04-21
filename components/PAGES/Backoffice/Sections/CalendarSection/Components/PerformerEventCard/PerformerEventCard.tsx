import { BackOficceDataCard } from '../../../../../../UI/BackOfficeDataCard/BackOficceDataCard';
import { TransformedCalendarEvent } from '../../model/types/calendarEventTypes';

interface Props {
  event: TransformedCalendarEvent;
  deleteEvent: (id: number) => void;
}

const PerformerEventCard = ({ event, deleteEvent }: Props) => {
  const disableDelete = [
    'Занят мероприятием не полностью',
    'На рассмотрении заказа',
    'Занят мероприятием',
  ].includes(event.status);

  const eventData = [
    {
      title: 'Дата',
      value: event.beginDate,
    },
    {
      title: 'Тип действия',
      value: event.actionType,
    },
    {
      title: 'Время',
      value: event.time,
    },
    {
      title: 'Изменение цены',
      value: event.changePrice,
    },
    {
      title: 'Заказ(ы)',
      value: '-',
    },
    {
      title: 'Статус дня',
      value: event.status,
    },
  ];

  return (
    <BackOficceDataCard
      data={eventData}
      deleteEvent={deleteEvent}
      id={event.id}
      disableDelete={disableDelete}
    />
  );
};

export default PerformerEventCard;
