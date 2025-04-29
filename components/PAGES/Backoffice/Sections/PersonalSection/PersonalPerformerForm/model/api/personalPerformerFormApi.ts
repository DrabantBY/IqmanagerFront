import { performerApi } from '../../../../../../../../store/api/performerApi';
import {
  PerformerData,
  PersonalPerformerData,
} from '../types/personalPerformerFormTypes';

const personalPerformerFormApi = performerApi.injectEndpoints({
  endpoints: (build) => ({
    sendPersonalPerformerForm: build.mutation<string, PersonalPerformerData>({
      query(data) {
        return {
          url: '/api/editData',
          method: 'POST',
          body: data,
          responseHandler: (res) => res.text(),
        };
      },
    }),
    getPersonalPerformerData: build.query<PerformerData, void>({
      query() {
        return {
          url: '/api/performer',
          method: 'GET',
        };
      },
    }),
  }),
  overrideExisting: true,
});

export const {
  useSendPersonalPerformerFormMutation,
  useGetPersonalPerformerDataQuery,
} = personalPerformerFormApi;
