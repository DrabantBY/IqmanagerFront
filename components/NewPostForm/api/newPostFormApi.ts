import { performerApi } from '../../../store/api/performerApi';
import { IndividualPost, RatesAndServicesType } from '../../../store/Posts/postByIdSlice';
import {
  Category,
  DeliveryType,
  PaymentType,
  PerformerConditionsType,
  PerformerExtraType,
  PerformerRatesAndServicesType,
  PostSchema,
  PostSchemaResponse,
  PostType,
  Subcategory,
} from '../model/types/post';

export const mapPostType: Record<PostType, string> = {
  SERVICES: 'Услуги',
  RENT: 'Аренда',
  TRANSPORT: 'Транспорт',
  PRODUCT: 'Продукт',
};

export const mapPaymentType: Record<PaymentType, string> = {
  FIX: 'Фиксированная цена',
  HOURS: 'За час',
  HOURS_AND_FIX: 'За час + фиксированная цена',
  PEOPLE: 'За человека',
};

export const mapDeliveryType: Record<DeliveryType, string> = {
  NO_DELIVERY: 'Без доставки',
  FREE_UNLIMITED: 'Бесплатная',
  FREE_LIMITED_KILOMETER:
    'Бесплатно в пределах радиуса, далее плата за километр',
  FREE_LIMITED_FIXED: 'Бесплатно в пределах радиуса, далее фиксированная плата',
  PER_KILOMETER: 'Оплата за километр',
  FIXED: 'Фиксированная оплата',
  FIXED_AND_PER_KILOMETER: 'Фиксированная оплата + за километр',
  FIXED_PLUS_FIXED: "Фиксированная оплата в пределах радиуса, далее + фиксированная плата"
};

export interface PaymentTypeResponse {
  label: string;
  value: PaymentType;
}

export interface PostTypeResponse {
  value: PostType;
  label: string;
}

export interface CategoryResponse {
  value: number;
  label: string;
}

export interface DeliveryTypeResponse {
  label: string;
  value: DeliveryType;
}

export interface RatesAndServicesArg {
  ratesAndServices: PerformerRatesAndServicesType[];
  id: number;
}
export interface UpdateRatesAndServicesArg {
  ratesAndServices: RatesAndServicesType[];
  postId: number;

}

export interface ExtraArg {
  extra: PerformerExtraType;
  id: number;
}

export interface UpdateExtraArg {
  extra: PerformerExtraType;
  id: number;
}
export interface ConditionsArg {
  conditions: PerformerConditionsType;
  id: number;
}
export interface PerformerPostByIdResponce extends IndividualPost {
  template: number;
  categories: Subcategory[];
}

const newPostFormApi = performerApi.injectEndpoints({
  endpoints: (build) => ({
    uploadFiles: build.mutation<void, FormData>({
      query(data) {
        return {
          url: '/api/addImageSet',
          method: 'POST',
          body: data,
        };
      },
    }),
    addVideoSet: build.mutation<void, {id: number, videos: string[]}>({
      query(data) {
        return {
          url: '/api/addVideoSet',
          method: 'POST',
          body: data,
        };
      },
    }),
    uploadPdfSet: build.mutation<void, FormData>({
      query(data) {
        return {
          url: '/api/addPdfToSet',
          method: 'POST',
          body: data,
        };
      },
    }),
    uploadMainImage: build.mutation<void, FormData>({
      query(data) {
        return {
          url: '/api/addMainImage',
          method: 'POST',
          body: data,
        };
      },
    }),
    deleteMainImage: build.mutation<void, { postId: number }>({
      query({ postId }) {
        return {
          url: `/api/deleteMainImage?postId=${postId}`,
          method: 'DELETE',
          responseHandler: (response) => response.text(),
        };
      },
    }),
    deleteImageFromPost: build.mutation<
      void,
      { postId: number; imageId: number; keyImage: string }
    >({
      query({ postId, imageId, keyImage }) {
        return {
          url: `/api/deleteImageFromPost?postId=${postId}&imageId=${imageId}&keyImage=${keyImage}`,
          method: 'DELETE',
        };
      },
    }),
    deletePdfFromPost: build.mutation<
      void,
      { postId: number; pdfId: number;}
    >({
      query({ postId, pdfId }) {
        return {
          url: `/api/deletePdfFromPost?postId=${postId}&pdfId=${pdfId}`,
          method: 'DELETE',
        };
      },
    }),

    uploadImagesToRatesAndServices: build.mutation<number[], FormData>({
      query(data) {
        return {
          url: '/api/addImagesToRatesAndService',
          method: 'POST',
          body: data,
        };
      },
    }),
    createPost: build.mutation<PostSchemaResponse, PostSchema>({
      query(args) {
        return {
          url: `/api/newPost`,
          method: 'POST',
          body: {
            ...args,
          },
        };
      },
    }),
    editPost: build.mutation<PostSchemaResponse, PostSchema & { id: number }>({
      query(args) {
        return {
          url: `/api/updatePost`,
          method: 'POST',
          body: {
            ...args,
          },
          params: {
            id: args.id,
          },
        };
      },
    }),
    addConditionsToPost: build.mutation<string, ConditionsArg>({
      query(args) {
        return {
          url: `/api/addConditions`,
          method: 'POST',
          body: args.conditions,
          params: {
            id: args.id,
          },
        };
      },
    }),
    addExtraToPost: build.mutation<string, ExtraArg>({
      query(arg) {
        return {
          url: `/api/addExtra`,
          method: 'POST',
          body: arg.extra,
          params: {
            id: arg.id,
          },
        };
      },
    }),
    updateExtraToPost: build.mutation<
      string,
      UpdateExtraArg & { postId: number }
    >({
      query(arg) {
        return {
          url: `/api/updateExtra`,
          method: 'POST',
          body: { ...arg.extra, id: arg.id },
          params: {
            postId: arg.postId,
          },
        };
      },
    }),
    addRatesToPost: build.mutation<number[], RatesAndServicesArg>({
      query(arg) {
        return {
          url: `/api/addRatesAndService`,
          method: 'POST',
          body: arg.ratesAndServices,
          params: {
            id: arg.id,
          },
        };
      },
    }),
    updateRatesToPost: build.mutation<number[], UpdateRatesAndServicesArg>({
      query(arg) {
        return {
          url: `/api/updateRates`,
          method: 'POST',
          body: arg.ratesAndServices,
          params: {
            id: arg.postId,
          },
          responseHandler: (response) => response.text(),
        };
      },
    }),
    deleteRates: build.mutation<
      number[],
      { keyImage: string; postId: number; ratesId: number }
    >({
      query(arg) {
        return {
          url: `/api/deleteRates?postId=${arg.postId}&ratesId=${arg.ratesId}${
            arg.keyImage ? `&keyImage=${arg.keyImage}` : ''
          }`,
          method: 'DELETE',
          responseHandler: (response) => response.text(),
        };
      },
    }),

    getPerformerPostById: build.query<
      PerformerPostByIdResponce,
      { id: number }
    >({
      query: ({ id }) => ({
        url: '/api/getPost',
        method: 'GET',
        params: {
          postId: id,
        },
      }),
    }),

    getPaymentType: build.query<PaymentTypeResponse[], void | undefined>({
      query: () => ({
        url: '/api/getPaymentType',
        method: 'GET',
      }),
      transformResponse: (response: PaymentType[]) => {
        return response.map((item) => ({
          value: item,
          label: mapPaymentType[item],
        }));
      },
    }),

    getDeliveryType: build.query<DeliveryTypeResponse[], void | undefined>({
      query: () => ({
        url: '/api/getDeliveryType',
        method: 'GET',
      }),
      transformResponse: (response: DeliveryType[]) =>
        response.map((item) => ({
          value: item,
          label: mapDeliveryType[item],
        })),
    }),

    getTemplates: build.query<CategoryResponse[], void | undefined>({
      query: () => ({
        url: '/api/getTemplates',
        method: 'GET',
      }),
      transformResponse: (response: Category[]) =>
        response.map((item) => ({
          value: item.id,
          label: item.name,
        })),
    }),
    getSubcategories: build.query<Subcategory[][], { id: number }>({
      query: ({ id }) => ({
        url: '/api/getPublishedCatalogCategories',
        method: 'GET',
        params: {
          templateId: id,
        },
      }),
    }),

    getPostTypes: build.query<PostTypeResponse[], void | undefined>({
      query: () => ({
        url: '/api/getPostType',
        method: 'GET',
      }),
      transformResponse: (response: PostType[]) =>
        response.map((item) => ({
          value: item,
          label: mapPostType[item],
        })),
    }),
  }),
  overrideExisting: true,
});

export const {
  useGetPaymentTypeQuery,
  useGetDeliveryTypeQuery,
  useGetTemplatesQuery,
  useGetSubcategoriesQuery,
  useGetPostTypesQuery,
  useGetPerformerPostByIdQuery,
  useCreatePostMutation,
  useEditPostMutation,
  useDeleteRatesMutation,
  useUpdateRatesToPostMutation,
  useUploadFilesMutation,
  useUploadPdfSetMutation,
  useUploadImagesToRatesAndServicesMutation,
  useUploadMainImageMutation,
  useDeleteMainImageMutation,
  useDeleteImageFromPostMutation,
  useDeletePdfFromPostMutation,
  useAddConditionsToPostMutation,
  useAddExtraToPostMutation,
  useUpdateExtraToPostMutation,
  useAddRatesToPostMutation,
  useAddVideoSetMutation,
} = newPostFormApi;
