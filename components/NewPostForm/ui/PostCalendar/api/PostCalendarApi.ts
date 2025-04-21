import { performerApi } from '../../../../../store/api/performerApi';
import { CalendarEventResponse } from '../../../../PAGES/Backoffice/Sections/CalendarSection/model/types/calendarEventTypes';
import { NewEventDataPost } from '../model/types';

const PostCalendarApi = performerApi.injectEndpoints({
  endpoints: (build) => ({
    addNewPostCalendarEvent: build.mutation<
      string,
      { events: NewEventDataPost[]; postId: number }
    >({
      query({ events, postId }) {
        return {
          url: '/api/newCalendarEvent',
          method: 'POST',
          params: { postId },
          body: events,
          responseHandler: (res) => res.text(),
        };
      },
    }),
    deletePostCalendarEvent: build.mutation<string, number>({
      query(id) {
        return {
          url: `/api/deleteEventCalendar?calendarEventId=${id}`,
          method: 'DELETE',
          responseHandler: (res) => res.text(),
        };
      },
    }),
    getPostCalendar: build.query<CalendarEventResponse, { postId: number }>({
      query({ postId }) {
        return {
          url: '/api/calendar',
          method: 'GET',
          params: { postId },
        };
      },
    }),
  }),
  overrideExisting: true,
});

export const {
  useAddNewPostCalendarEventMutation,
  useGetPostCalendarQuery,
  useDeletePostCalendarEventMutation,
} = PostCalendarApi;
