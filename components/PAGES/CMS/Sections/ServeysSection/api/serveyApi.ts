import { cmsApi } from '../../../../../../store/api/cmsApi';
import { CreateSurveyRequest, EditSurveyRequest, Survey } from '../model/types';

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

    updateSurvey: builder.mutation<
      Survey,
      { id: number; dto: EditSurveyRequest }
    >({
      query: ({ id, dto }) => ({
        url: `/api/survey/update/${id}`,
        method: 'PUT',
        body: dto,
      }),
    }),

    deleteSurvey: builder.mutation<string, { id: number }>({
      query: ({ id }) => ({
        url: `/api/survey/delete/${id}`,
        method: 'DELETE',
        responseHandler: 'text',
      }),
    }),

    uploadSurveyImage: builder.mutation<string, { id: number; image: File }>({
      query: ({ id, image }) => {
        const formData = new FormData();
        formData.append('survey_image', image);

        return {
          url: `/api/survey/addImage/${id}`,
          method: 'POST',
          body: formData,
        };
      },
    }),

    uploadAnswerImage: builder.mutation<string, { id: number; image: File }>({
      query: ({ id, image }) => {
        const formData = new FormData();
        formData.append('answer_image', image);

        return {
          url: `/api/survey/addImageAnswer/${id}`,
          method: 'POST',
          body: formData,
        };
      },
    }),

    deleteSurveyImage: builder.mutation<string, { id: number }>({
      query: ({ id }) => ({
        url: `/api/survey/deleteImage/${id}`,
        method: 'DELETE',
        responseHandler: 'text',
      }),
    }),

    deleteAnswerImage: builder.mutation<string, { id: number }>({
      query: ({ id }) => ({
        url: `/api/survey/deleteImageAnswer/${id}`,
        method: 'DELETE',
        responseHandler: 'text',
      }),
    }),
  }),
  overrideExisting: true,
});

export const {
  useCreateSurveyMutation,
  useGetSurveysListQuery,
  useGetSurveyByIdQuery,
  useUpdateSurveyMutation,
  useDeleteSurveyMutation,
  useUploadSurveyImageMutation,
  useUploadAnswerImageMutation,
  useDeleteSurveyImageMutation,
  useDeleteAnswerImageMutation,
} = cmsSurveyApi;
