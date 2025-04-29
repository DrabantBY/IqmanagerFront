import { useDeleteCalendarEventMutation } from '../../model/api/calendarEventApi';
import { CalendarEvent } from '../../model/types/calendarEventTypes';
import { transformEvents } from '../../model/utils/transformEvent';
import PerformerEventCard from '../PerformerEventCard/PerformerEventCard';

interface CalendarEventsGridProps {
  events: CalendarEvent[];
  refetchEvents: () => void;
}

export const CalendarEventsGrid = ({
  events,
  refetchEvents,
}: CalendarEventsGridProps) => {
  const transformedEvents = transformEvents(events);
  const [deleteCalendarEvent] = useDeleteCalendarEventMutation();

  const deleteEvent = (id: number) => {
    deleteCalendarEvent(id)
      .unwrap()
      .then(() => refetchEvents());
  };

  return (
    <div className="flex flex-col gap-y-5">
      {transformedEvents.length > 0 &&
        transformedEvents?.map((event) => (
          <PerformerEventCard
            key={event.id}
            event={event}
            deleteEvent={deleteEvent}
          />
        ))}
    </div>
  );
};
