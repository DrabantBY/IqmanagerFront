import { performerApi } from '../../../../../../../store/api/performerApi';
import {
  CalendarEventResponse,
  NewEventData,
} from '../types/calendarEventTypes';

const performerCalendarApi = performerApi.injectEndpoints({
  endpoints: (build) => ({
    addNewCalendarEvent: build.mutation<
      string,
      { events: NewEventData[]; postId?: number }
    >({
      query({ events, postId }) {
        if (postId) {
          return {
            url: '/api/newCalendarEvent',
            method: 'POST',
            params: { postId },
            body: events,
            responseHandler: (res) => res.text(),
          };
        } else {
          return {
            url: '/api/newCalendarEvent',
            method: 'POST',
            body: events,
            responseHandler: (res) => res.text(),
          };
        }
      },
    }),
    deleteCalendarEvent: build.mutation<string, number>({
      query(id) {
        return {
          url: `/api/deleteEventCalendar?calendarEventId=${id}`,
          method: 'DELETE',
          responseHandler: (res) => res.text(),
        };
      },
    }),

    getCalendar: build.query<CalendarEventResponse, { postId?: number }>({
      query({ postId }) {
        if (postId) {
          return {
            url: '/api/calendar',
            method: 'GET',
            params: { postId },
          };
        } else {
          return {
            url: '/api/calendar',
            method: 'GET',
          };
        }
      },
    }),

    calendarsWithPostSelect: build.query<number[], void>({
      query() {
        return {
          url: '/api/calendarsWithPostSelect',
          method: 'GET',
        };
      },
    }),
  }),
  overrideExisting: true,
});

export const {
  useAddNewCalendarEventMutation,
  useGetCalendarQuery,
  useDeleteCalendarEventMutation,
  useCalendarsWithPostSelectQuery,
} = performerCalendarApi;
