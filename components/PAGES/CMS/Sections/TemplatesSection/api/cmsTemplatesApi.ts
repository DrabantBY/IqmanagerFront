import { cmsApi } from '../../../../../../store/api/cmsApi';
import { Template } from '../model/types/templateTypes';

const cmsTemplatesApi = cmsApi.injectEndpoints({
  endpoints: (builder) => ({
    getTemplatesList: builder.query<Template[], { page: number; size: number }>(
      {
        query: (params) => ({
          url: `/api/getTemplates`,
          params,
        }),
      },
    ),
  }),
  overrideExisting: true,
});

export const { useGetTemplatesListQuery } = cmsTemplatesApi;
