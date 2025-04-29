import { NewEventData, CalendarEvent } from '../types/calendarEventTypes';

export const validateNewEventTime = (
  newEventData: NewEventData[],
  existingEvents: CalendarEvent[],
): { isValid: boolean; conflictMessage?: string } => {
  for (const newEvent of newEventData) {
    const newStartDate = new Date(newEvent.beginDate);
    const newEndDate = new Date(newEvent.endDate);

    const newStartTime = newStartDate.getTime();
    const newEndTime = newEndDate.getTime();

    const isAllDayEvent =
      newStartDate.toISOString() === newEndDate.toISOString();

    const isAvailable = !existingEvents.some((event) => {
      const eventStartDate = new Date(event.beginDate);
      const eventEndDate = new Date(event.endDate);

      const eventStartTime = eventStartDate.getTime();
      const eventEndTime = eventEndDate.getTime();

      const isTimeConflict =
        (newStartTime < eventEndTime && newEndTime > eventStartTime) ||
        (newStartTime === eventStartTime && newEndTime === eventEndTime);

      const isDayConflict =
        isAllDayEvent &&
        eventStartDate.toDateString() === newStartDate.toDateString() &&
        eventEndDate.toDateString() === newEndDate.toDateString();

      const isExistingAllDayConflict =
        eventStartDate.getHours() === 0 &&
        eventStartDate.getMinutes() === 0 &&
        eventEndDate.getHours() === 0 &&
        eventEndDate.getMinutes() === 0 &&
        newStartDate.toDateString() === eventStartDate.toDateString();

      return isTimeConflict || isDayConflict || isExistingAllDayConflict;
    });

    if (!isAvailable) {
      const conflictDate = newStartDate.toLocaleDateString('ru-RU', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      });
      return {
        isValid: false,
        conflictMessage: `Выбранное время ${conflictDate} пересекается с другим событием на этот день.`,
      };
    }
  }
  return { isValid: true };
};
