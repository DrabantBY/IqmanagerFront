export const API = {
  BASE: () => process.env.NEXT_PUBLIC_BASE_URL,

  ADMIN: {
    BASE: () => `${API.BASE()}${process.env.NEXT_PUBLIC_ADMIN_URL}`,
    USER: () => `${API.ADMIN.BASE()}/api/header`,
    DOCS: (key: string) => `${API.ADMIN.BASE()}/api/downloadPdf?key=${key}`,

    PROJECT: {
      LIST: () => `${API.ADMIN.BASE()}/api/project`,
      INSERT_ONE: () => `${API.ADMIN.BASE()}/api/project`,
      UPSERT_ONE: (id: string | number) =>
        `${API.ADMIN.BASE()}/api/project/${id}`,
      DELETE_ONE: (id: string | number) =>
        `${API.ADMIN.BASE()}/api/project/${id}`,
      DELETE_IMAGE: (id: string | number) =>
        `${API.ADMIN.BASE()}/api/project/photo/${id}`,
      DELETE_MAIN_IMAGE: (id: string | number) =>
        `${API.ADMIN.BASE()}/api/project/photo/main/${id}`,
    },

    AUTH: {
      LOGIN: () => `${API.ADMIN.BASE()}/api/authenticate`,
      LOGOUT: () => `${API.ADMIN.BASE()}/api/logout`,
    },

    TEMPLATES: {
      LIST: () => `${API.ADMIN.BASE()}/api/getTemplates`,
      SUBLIST: (id: string | number) =>
        `${API.ADMIN.BASE()}/api/getPublishedCatalogCategories/${id}`,
    },

    POSTS: {
      LIST: () => `${API.ADMIN.BASE()}/api/getModerationPosts`,
      ITEM: (id: string | number) =>
        `${API.ADMIN.BASE()}/api/getPostToUpdate/${id}`,
      UPSERT: () => `${API.ADMIN.BASE()}/api/editPost`,
      UPSERT_BLOCK: (id: string | number) =>
        `${API.ADMIN.BASE()}/api/switchPostBlockStatus/${id}`,
      UPSERT_LIKE: (id: string | number) =>
        `${API.ADMIN.BASE()}/api/switchPostLowLikeIq/${id}`,
      UPSERT_STAR: (id: string | number) =>
        `${API.ADMIN.BASE()}/api/switchPostStarStatus/${id}`,
      UPSERT_BUDGET: (id: string | number) =>
        `${API.ADMIN.BASE()}/api/switchPostLowPriceStatus/${id}`,
      UPSERT_STATUS: (id: string | number) =>
        `${API.ADMIN.BASE()}/api/updatePostStatus/${id}`,
      UPSERT_OWNER: (postId: string | number, ownerId: string | number) =>
        `${API.ADMIN.BASE()}/api/changePostOwner/${postId}/perf/${ownerId}`,
      UPSERT_MAIN_IMAGE: (id: string | number) =>
        `${API.ADMIN.BASE()}/api/updateMainImage/${id}`,
      DELETE_MAIN_IMAGE: (id: string | number) =>
        `${API.ADMIN.BASE()}/api/deleteMainImage/${id}`,
      UPSERT_IMAGES: (id: string | number) =>
        `${API.ADMIN.BASE()}/api/addImageToSet/${id}`,
      DELETE_IMAGE: (postId: string | number, imageId: string | number) =>
        `${API.ADMIN.BASE()}/api/deleteImageFromPost/${postId}/image/${imageId}`,
      UPSERT_VIDEO_LINK: (id: string | number) =>
        `${API.ADMIN.BASE()}/api/addVideoToSet/${id}`,
      UPSERT_VIDEO_FILE: (id: string | number) =>
        `${API.ADMIN.BASE()}/api/addVideo/${id}`,
      DELETE_VIDEO: (id: string | number) =>
        `${API.ADMIN.BASE()}/api/deleteVideoFromPost/${id}`,
      UPSERT_DOCS: (id: string | number) =>
        `${API.ADMIN.BASE()}/api/addPdfToSet/${id}`,
      DELETE_DOC: (postId: string | number, docId) =>
        `${API.ADMIN.BASE()}/api/deletePdfFromSet/${postId}/pdf/${docId}`,
      SIDE_INFO: (id: string | number) =>
        `${API.ADMIN.BASE()}/api/postSideInfo/${id}`,

      EXTRA: {
        UPSERT: (id: string | number) =>
          `${API.ADMIN.BASE()}/api/updateExtra/${id}`,
      },

      RATE: {
        UPSERT: (id: string | number) =>
          `${API.ADMIN.BASE()}/api/updateRates/${id}`,

        UPSERT_IMAGES: (id: string | number) =>
          `${API.ADMIN.BASE()}/api/addImagesToRatesAndService/${id}`,
      },
    },

    CATEGORY: {
      LIST: (id: string | number) => `${API.ADMIN.BASE()}/api/category/${id}`,
      INSERT: () => `${API.ADMIN.BASE()}/api/newCategory`,
      UPSERT: () => `${API.ADMIN.BASE()}/api/updateCategory`,
      DELETE: () => `${API.ADMIN.BASE()}/api/deleteCategory`,
      UPSERT_IMG: (id: string | number) =>
        `${API.ADMIN.BASE()}/api/updateCategoryImage/${id}`,
    },

    POPULAR: {
      LIST: () => `${API.ADMIN.BASE()}/api/customPopular`,
      INSERT: () => `${API.ADMIN.BASE()}/api/customPopular`,
      UPSERT: () => `${API.ADMIN.BASE()}/api/customPopular`,
      DELETE: (id: string | number) =>
        `${API.ADMIN.BASE()}/api/customPopular/${id}`,
    },

    FEEDBACK: {
      LIST: () => `${API.ADMIN.BASE()}/api/feedback`,
      INSERT: () => `${API.ADMIN.BASE()}/api/feedback`,
      UPSERT: () => `${API.ADMIN.BASE()}/api/feedback`,
      DELETE: () => `${API.ADMIN.BASE()}/api/feedback`,
    },

    BANNERS: {
      LIST: () => `${API.ADMIN.BASE()}/api/getAllBanners`,
      INSERT: () => `${API.ADMIN.BASE()}/api/addBanner`,
      UPSERT: (id: string | number) =>
        `${API.ADMIN.BASE()}/api/updateBanner/${id}`,
      DELETE: (id: string | number) =>
        `${API.ADMIN.BASE()}/api/deleteBanner/${id}`,
      UPSERT_IMG: (id: string | number) =>
        `${API.ADMIN.BASE()}/api/addImageToBanner/${id}`,
      DELETE_IMG: (id: string | number) =>
        `${API.ADMIN.BASE()}/api/deleteImageFromBanner/${id}`,
    },
  },

  PERFORMER: {
    BASE: () => `${API.BASE()}${process.env.NEXT_PUBLIC_PERFORMER_URL}`,
    USER: () => `${API.PERFORMER.BASE()}/api/header`,

    AUTH: {
      LOGIN: () => `${API.PERFORMER.BASE()}/api/authenticate`,
      SIGNUP: () => `${API.PERFORMER.BASE()}/api/register`,
      LOGOUT: () => `${API.PERFORMER.BASE()}/api/logout`,
      QUERY_CODE: () => `${API.PERFORMER.BASE()}/api/getCode`,
      RESET_CODE: () => `${API.PERFORMER.BASE()}/api/pswdResetCode`,
      RESET_PASSWORD: () => `${API.PERFORMER.BASE()}/api/resetPassword`,
    },
  },

  CLIENT: {
    BASE: () => `${API.BASE()}${process.env.NEXT_PUBLIC_CLIENT_URL}`,
    USER: () => `${API.CLIENT.BASE()}/api/header`,
    IMAGE: (key: string) => `${API.CLIENT.BASE()}/api/downloadImage?key=${key}`,
    VIDEO: (key: string) => `${API.CLIENT.BASE()}/api/video?key=${key}`,
    POPULAR: () => `${API.CLIENT.BASE()}/api/pop`,
    BANNERS: () => `${API.CLIENT.BASE()}/api/getAllBanners`,
    STARS: () => `${API.CLIENT.BASE()}/api/stars`,
    SEARCH: () => `${API.CLIENT.BASE()}/api/search`,
    BITRIX: () =>
      'https://iqmanager.bitrix24.ru/rest/13/y4gpfne9363o6bzz/crm.lead.add',
    FAVORITES: (id: string | number = '') =>
      `${API.CLIENT.BASE()}/api/favorites/${id}`,

    PROJECT: {
      LIST: () => `${API.CLIENT.BASE()}/api/project`,
      ITEM: (id: string | number) => `${API.CLIENT.BASE()}/api/project/${id}`,
    },

    CATEGORY: {
      LIST: () => `${API.CLIENT.BASE()}/api/`,
      ITEM: (id: string | number) => `${API.CLIENT.BASE()}/api/category/${id}`,
    },

    ORDERS: {
      LIST: () => `${API.CLIENT.BASE()}/api/basket`,
      DELETE: () => `${API.CLIENT.BASE()}/api/delElOr`,

      PAYMENT: {
        TINK: {
          INIT: () => `${API.CLIENT.BASE()}/api/tbank/init`,
        },
        SBER: {
          INIT: () => `${API.CLIENT.BASE()}/api/sberpay/registerOrder`,
          UPSERT: () => `${API.CLIENT.BASE()}/api/sberpay/updatePaymentOrder`,
        },
      },
    },

    LOCATION: {
      COUNTRY: (country: string) =>
        `${API.CLIENT.BASE()}/api/choiceCountry/${country}`,
      REGION: (region: string, countryId: string | number) =>
        `${API.CLIENT.BASE()}/api/choiceRegion/${countryId}/${region}`,
      CITY: (city: string, regionId: string | number) =>
        `${API.CLIENT.BASE()}/api/choiceCity/${regionId}/${city}`,
    },

    CART: {
      LIST: () => `${API.CLIENT.BASE()}/api/postsByIds`,
      PROPOSAL: () => `${API.CLIENT.BASE()}/api/recommendation/basket`,
    },

    AUTH: {
      LOGIN: () => `${API.CLIENT.BASE()}/api/authenticate`,
      SIGNUP: () => `${API.CLIENT.BASE()}/api/register`,
      LOGOUT: () => `${API.CLIENT.BASE()}/api/logout`,
      QUERY_CODE: () => `${API.CLIENT.BASE()}/api/getCode`,
      RESET_CODE: () => `${API.CLIENT.BASE()}/api/pswdResetCode`,
      RESET_PASSWORD: () => `${API.CLIENT.BASE()}/api/resetPassword`,
    },

    POSTS: {
      LIST: () => `${API.CLIENT.BASE()}/api/posts`,
      POPULAR: () => `${API.CLIENT.BASE()}/api/popularPosts`,
      ITEM: (id: string | number) => `${API.CLIENT.BASE()}/api/post/${id}`,
      PROPOSAL: (postId: string | number, categoryId: string | number) =>
        `${API.CLIENT.BASE()}/api/recommendation/post/${postId}/${categoryId}`,
    },
  },
};
