import { cmsApi } from '../../../../../../../../store/api/cmsApi';
import { promoDTOI, PromoI, PromoStatusI } from '../model/types';

const PromoTableApi = cmsApi.injectEndpoints({
  overrideExisting: true,
  endpoints: (build) => ({
    getAllPromo: build.query<PromoI[], void>({
      query: () => {
        return {
          url: 'api/getAllPromo',
          method: 'GET',
        };
      },
    }),
    getPromoById: build.query<PromoI, number>({
      query: (id) => ({
        url: `api/getPromoById/${id}`,
        method: 'GET',
      }),
    }),
    getPromoStatuses: build.query<PromoStatusI, void>({
      query: () => ({
        url: 'api/promoStatuses',
        method: 'GET',
      }),
    }),
    updatePromoById: build.mutation<
      PromoI,
      { id: number; promoDTO: promoDTOI }
    >({
      query: ({ id, promoDTO }) => ({
        url: `api/updatePromo/${id}`,
        method: 'PUT',
        body: promoDTO,
      }),
    }),
    addImageToPromo: build.mutation<void, { id: number; images: File[] }>({
      query: ({ id, images }) => {
        const formData = new FormData();
        images.forEach((image) => formData.append('images', image));

        return {
          url: `api/addImageToPromo/${id}`,
          method: 'POST',
          body: formData,
        };
      },
    }),
    addPromo: build.mutation<PromoI, { promoDTO: promoDTOI }>({
      query: ({ promoDTO }) => ({
        url: 'api/addPromo',
        method: 'POST',
        body: promoDTO,
      }),
    }),
    addRulesToPromo: build.mutation<void, { id: number; rules }>({
      query: ({ id, rules }) => {
        return {
          url: `api/addRulesToPromo/${id}`,
          method: 'POST',
          body: rules,
        };
      },
    }),
    deleteImageFromPromo: build.mutation<void, number>({
      query: (id) => ({
        url: `api/deleteImageFromPromo/${id}`,
        method: 'DELETE',
      }),
    }),
    deletePromo: build.mutation<void, number>({
      query: (id) => ({
        url: `api/deletePromo/${id}`,
        method: 'DELETE',
      }),
    }),
    deleteRulesFromPromo: build.mutation<void, number>({
      query: (id) => ({
        url: `api/deleteRulesFromPromo/${id}`,
        method: 'DELETE',
      }),
    }),
  }),
});

export const {
  useGetAllPromoQuery,
  useGetPromoByIdQuery,
  useGetPromoStatusesQuery,
  useUpdatePromoByIdMutation,
  useAddImageToPromoMutation,
  useAddPromoMutation,
  useAddRulesToPromoMutation,
  useDeleteImageFromPromoMutation,
  useDeletePromoMutation,
  useDeleteRulesFromPromoMutation,
} = PromoTableApi;
