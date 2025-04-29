import { cmsApi } from '../../../../../../../../store/api/cmsApi';
import { BannerI, BannerDTO } from '../model/types';

const BannersTableApi = cmsApi.injectEndpoints({
  endpoints: (build) => ({
    getAllBanners: build.query<BannerI[], void>({
      query: () => {
        return {
          url: '/api/getAllBanners',
          method: 'GET',
        };
      },
    }),
    addBanner: build.mutation<BannerI, { bannerDTO: BannerDTO }>({
      query: ({ bannerDTO }) => ({
        url: '/api/addBanner',
        method: 'POST',
        body: bannerDTO,
      }),
    }),
    addImageToBanner: build.mutation<void, { id: number; image: File }>({
      query: ({ id, image }) => {
        const formData = new FormData();
        formData.append('image', image);

        return {
          url: `/api/addImageToBanner/${id}`,
          method: 'POST',
          body: formData,
        };
      },
    }),
    deleteBanner: build.mutation<void, number>({
      query: (id) => ({
        url: `/api/deleteBanner/${id}`,
        method: 'DELETE',
      }),
    }),
    deleteImageFromBanner: build.mutation<void, number>({
      query: (id) => ({
        url: `/api/deleteImageFromBanner/${id}`,
        method: 'DELETE',
      }),
    }),
    getBannerById: build.query<BannerI, number>({
      query: (id) => ({
        url: `/api/getBannerById/${id}`,
        method: 'GET',
      }),
    }),
    updateBanner: build.mutation<BannerI, { id: number; bannerDTO: BannerDTO }>(
      {
        query: ({ id, bannerDTO }) => ({
          url: `/api/updateBanner/${id}`,
          method: 'PUT',
          body: bannerDTO,
        }),
      },
    ),
    visibilityBanner: build.mutation<void, number>({
      query: (id) => ({
        url: `/api/visibilityBanner/${id}`,
        method: 'PUT',
      }),
    }),
  }),
});

export const {
  useGetAllBannersQuery,
  useAddBannerMutation,
  useAddImageToBannerMutation,
  useDeleteBannerMutation,
  useDeleteImageFromBannerMutation,
  useGetBannerByIdQuery,
  useUpdateBannerMutation,
  useVisibilityBannerMutation,
} = BannersTableApi;
