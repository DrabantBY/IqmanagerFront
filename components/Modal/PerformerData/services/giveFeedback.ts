import { clientApi } from '../../../../store/api/userApi';

interface Feedback {
  orderId: number;
  stars: number;
  text: string;
  id: number;
}

const giveFeedback = clientApi.injectEndpoints({
  endpoints: (builder) => ({
    giveFeedback: builder.mutation<Feedback, Omit<Feedback, 'id'>>({
      query: (body) => ({
        url: '/api/giveFeedback',
        method: 'POST',
        body,
      }),
    }),
  }),
  overrideExisting: true,
});

export const { useGiveFeedbackMutation } = giveFeedback;
