import { cmsApi } from '../../../../../../store/api/cmsApi';
import { CreateSurveyRequest, Survey } from '../model/types';

const cmsSurveyApi = cmsApi.injectEndpoints({
  endpoints: (builder) => ({
    createSurvey: builder.mutation<Survey, CreateSurveyRequest>({
      query: (survey) => ({
        url: '/api/survey/create',
        method: 'POST',
        body: survey,
      }),
    }),
    getSurveysList: builder.query<Survey[], void>({
      query: () => ({
        url: '/api/survey/',
        method: 'GET',
      }),
    }),
    getSurveyById: builder.query<Survey, number>({
      query: (id) => ({
        url: `/api/survey/${id}`,
        method: 'GET',
      }),
    }),
  }),
  overrideExisting: true,
});

export const {
  useCreateSurveyMutation,
  useGetSurveysListQuery,
  useGetSurveyByIdQuery,
} = cmsSurveyApi;
