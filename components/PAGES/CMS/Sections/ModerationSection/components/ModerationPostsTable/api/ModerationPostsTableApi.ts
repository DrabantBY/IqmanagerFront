import { PerformerI } from 'components/PAGES/CMS/Sections/UsersSection/components/PerformersTable/model/types';
import { cmsApi } from '../../../../../../../../store/api/cmsApi';
import {
  DeliveryTypeResponse,
  mapDeliveryType,
  mapPaymentType,
  mapPostType,
  PaymentTypeResponse,
  PostTypeResponse,
} from '../../../../../../../NewPostForm/api/newPostFormApi';
import {
  DeliveryType,
  PaymentType,
  PostType,
  Subcategory,
} from '../../../../../../../NewPostForm/model/types/post';
import { Template } from '../../../../TemplatesSection/model/types/templateTypes';
import {
  EditPostBody,
  ExtraUpdate,
  getAllModerationPostsParamsI,
  getAllModerationPostsServerResponseI,
  getPortToUpdateParam,
  PostConditions,
  PostI,
  PostSideInfo,
  PostSideInfoDto,
  ratesAndServiceI,
} from '../model/types';

const ModerationPostsTableApi = cmsApi.injectEndpoints({
  endpoints: (build) => ({
    getAllModerationPosts: build.query<
      getAllModerationPostsServerResponseI,
      getAllModerationPostsParamsI
    >({
      query: (params) => {
        return {
          url: '/api/getModerationPosts',
          method: 'GET',
          params,
        };
      },
    }),
    switchPostBlockStatus: build.query<string, number>({
      query: (id) => {
        return {
          url: `/api/switchPostBlockStatus/${id}`,
          method: 'PATCH',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
        };
      },
    }),
    switchPostLowPriceStatus: build.query<string, number>({
      query: (id) => {
        return {
          url: `/api/switchPostLowPriceStatus/${id}`,
          method: 'PATCH',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
        };
      },
    }),
    switchPostStarStatus: build.query<string, number>({
      query: (id) => {
        return {
          url: `/api/switchPostStarStatus/${id}`,
          method: 'PATCH',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
        };
      },
    }),
    updatePostStatus: build.query<string, { id: number; status: string }>({
      query: ({ id, status }) => {
        return {
          url: `/api/updatePostStatus/${id}`,
          method: 'PATCH',
          params: { status },
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
        };
      },
    }),
    getPostToUpdate: build.query<PostI, getPortToUpdateParam>({
      query: (params) => {
        return {
          url: '/api/getPostToUpdate',
          method: 'GET',
          params,
        };
      },
    }),
    editPost: build.mutation<string, EditPostBody>({
      query: (post) => {
        return {
          url: '/api/editPost',
          method: 'POST',
          body: post,
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
        };
      },
    }),
    addImageToSet: build.mutation<string, { id: number; image: File[] }>({
      query: ({ id, image }) => {
        const formData = new FormData();
        image.forEach((file) => formData.append('image', file));
        return {
          url: `/api/addImageToSet?id=${id}`,
          method: 'POST',
          body: formData,
        };
      },
    }),
    addVideoToSet: build.mutation<string, { id: number; video: string }>({
      query: ({ id, video }) => {
        return {
          url: `/api/addVideoToSet?id=${id}`,
          method: 'POST',
          params: { video },
        };
      },
    }),
    deleteImageSet: build.mutation<string, number>({
      query: (id) => {
        return {
          url: `/api/deleteImageSet?id=${id}`,
          method: 'DELETE',
        };
      },
    }),
    deleteVideoSet: build.mutation<string, number>({
      query: (id) => {
        return {
          url: `/api/deleteVideoSet?id=${id}`,
          method: 'DELETE',
        };
      },
    }),
    getTemplatesList: build.query<Template[], void>({
      query: () => ({
        url: `/api/getTemplates`,
      }),
    }),
    addPdfToSet: build.mutation<string, { id: number; pdf: File[] }>({
      query: ({ id, pdf }) => {
        const formData = new FormData();
        pdf.forEach((file) => formData.append('pdf', file));
        return {
          url: `/api/addPdfToSet?id=${id}`,
          method: 'POST',
          body: formData,
        };
      },
    }),
    deleteCategoryFromPost: build.mutation<
      string,
      { categoryId: number; postId: number }
    >({
      query: (params) => {
        return {
          url: `/api/deleteCategoryFromPost`,
          method: 'DELETE',
          params,
        };
      },
    }),
    deleteImageFromPost: build.mutation<
      string,
      { imageId: number; keyImage: string; postId: number }
    >({
      query: (params) => {
        return {
          url: `/api/deleteImageFromPost`,
          method: 'DELETE',
          params,
        };
      },
    }),
    deletePdfFromSet: build.mutation<string, { pdfId: number; postId: number }>(
      {
        query: (params) => {
          return {
            url: `/api/deletePdfFromSet`,
            method: 'DELETE',
            params,
          };
        },
      },
    ),
    deleteRates: build.mutation<string, { ratesId: number }>({
      query: (params) => {
        return {
          url: `/api/deleteRates`,
          method: 'DELETE',
          params,
        };
      },
    }),
    updateCategoryToPost: build.mutation<
      string,
      { categories: number[]; postId: number }
    >({
      query: (params) => {
        return {
          url: `/api/updateCategoryToPost`,
          method: 'POST',
          params,
        };
      },
    }),
    updateConditions: build.mutation<
      string,
      { id: number; conditions: PostConditions }
    >({
      query: ({ id, conditions }) => {
        return {
          url: `/api/updateConditions?id=${id}`,
          method: 'POST',
          body: conditions,
        };
      },
    }),
    updateExtra: build.mutation<string, { postId: number; extra: ExtraUpdate }>(
      {
        query: ({ postId, extra }) => {
          return {
            url: `/api/updateExtra?postId=${postId}`,
            method: 'POST',
            body: extra,
          };
        },
      },
    ),
    updateMainImage: build.mutation<string, FormData>({
      query: (data) => {
        return {
          url: `/api/updateMainImage`,
          method: 'POST',
          body: data,
        };
      },
    }),
    deleteMainImage: build.mutation<string, { id: number; mainImage: null }>({
      query: ({ id, mainImage }) => {
        const mainImageFormData = new FormData();
        mainImageFormData.append('id', id.toString());
        mainImageFormData.append('mainImage', '');
        return {
          url: `/api/updateMainImage`,
          method: 'POST',
          body: mainImageFormData,
        };
      },
    }),
    updateRates: build.mutation<
      string,
      { id: number; ratesAndService: ratesAndServiceI[] }
    >({
      query: ({ id, ratesAndService }) => {
        return {
          url: `/api/updateRates?id=${id}`,
          method: 'POST',
          body: ratesAndService,
        };
      },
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
    addImagesToRatesAndService: build.mutation<string, FormData>({
      query: (data) => {
        return {
          url: `/api/addImagesToRatesAndService`,
          method: 'POST',
          body: data,
        };
      },
    }),
    deleteRatesImage: build.mutation<string, { ratesId: number }>({
      query: ({ ratesId }) => {
        return {
          url: `/api/deleteRatesImage`,
          method: 'DELETE',
          params: { ratesId },
        };
      },
    }),
    changePostOwner: build.mutation<string, { performerId: number, postId: number }>({
      query: ({ performerId, postId }) => {
        return {
          url: `/api/changePostOwner`,
          method: 'POST',
          params: {  performerId, postId  },
          responseHandler: (res) => res.text(),
        };
      },
    }),
    searchPerf: build.query<PerformerI[], { fullName?: string; id?: number; phone?: string }>({
      query: (params) => ({
        url: `/api/searchPerf`,
        method: 'POST',
        params,
      }),
    }),
    
    getPostSideInfo: build.query<PostSideInfo[], { postId: number }>({
      query: ({ postId }) => ({
        url: '/api/postSideInfo',
        method: 'GET',
        params: { postId },
      }),
    }),

    createPostSideInfo: build.mutation<
      string,
      { postId: number; postSideInfoDto: PostSideInfoDto }
    >({
      query: ({ postId, postSideInfoDto }) => ({
        url: '/api/postSideInfo',
        method: 'POST',
        params: { postId },
        body: postSideInfoDto,
        headers: { 'Content-Type': 'application/json' },
        responseHandler: (response) => response.text(),
      }),
    }),

    updatePostSideInfo: build.mutation<
      string,
      {
        postId: number;
        sideInfoId: number;
        postSideInfoDto: PostSideInfoDto;
      }
    >({
      query: ({ postId, sideInfoId, postSideInfoDto }) => ({
        url: '/api/postSideInfo',
        method: 'PUT',
        params: {
          postId,
          sideInfoId,
        },
        body: postSideInfoDto,
        headers: { 'Content-Type': 'application/json' },
        responseHandler: (response) => response.text(),
      }),
    }),

    deletePostSideInfo: build.mutation<
      string,
      { postId: number; sideInfoId: number }
    >({
      query: ({ postId, sideInfoId }) => ({
        url: `/api/postSideInfo/${sideInfoId}`,
        method: 'DELETE',
        params: { postId },
        responseHandler: (response) => response.text(),
      }),
    }),
  }),
  overrideExisting: true,
});

export const {
  useGetAllModerationPostsQuery,
  useLazySwitchPostBlockStatusQuery,
  useLazyUpdatePostStatusQuery,
  useGetPostToUpdateQuery,
  useEditPostMutation,
  useAddImageToSetMutation,
  useAddVideoToSetMutation,
  useDeleteImageSetMutation,
  useDeleteVideoSetMutation,
  useGetTemplatesListQuery,
  useAddPdfToSetMutation,
  useDeleteCategoryFromPostMutation,
  useDeleteImageFromPostMutation,
  useDeletePdfFromSetMutation,
  useDeleteRatesMutation,
  useUpdateCategoryToPostMutation,
  useUpdateConditionsMutation,
  useUpdateExtraMutation,
  useUpdateMainImageMutation,
  useUpdateRatesMutation,
  useGetDeliveryTypeQuery,
  useGetPaymentTypeQuery,
  useGetPostTypesQuery,
  useGetSubcategoriesQuery,
  useDeleteMainImageMutation,
  useAddImagesToRatesAndServiceMutation,
  useDeleteRatesImageMutation,
  useLazySwitchPostLowPriceStatusQuery,
  useLazySwitchPostStarStatusQuery,
  useChangePostOwnerMutation,
  useSearchPerfQuery,
  useGetPostSideInfoQuery,
  useCreatePostSideInfoMutation,
  useUpdatePostSideInfoMutation,
  useDeletePostSideInfoMutation,
} = ModerationPostsTableApi;
