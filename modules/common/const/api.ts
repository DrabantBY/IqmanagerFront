export const API = {
  BASE: () => process.env.NEXT_PUBLIC_BASE_URL,

  ADMIN: {
    BASE: () => `${API.BASE()}${process.env.NEXT_PUBLIC_ADMIN_URL}`,

    POSTS: {
      LIST: () => `${API.ADMIN.BASE()}/api/getModerationPosts`,
      UPSERT_BLOCK: (id: string | number) =>
        `${API.ADMIN.BASE()}/api/switchPostBlockStatus/${id}`,
      DELETE_IMAGE: () => `${API.ADMIN.BASE()}/api/deleteImageFromPost`,
      DELETE_VIDEO: () => `${API.ADMIN.BASE()}/api/deleteVideoFromPost`,
    },

    CATEGORY: {
      LIST: (id: string | number) => `${API.CLIENT.BASE()}/api/category/${id}`,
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

    AUTH: {
      QUERY_CODE: () => `${API.PERFORMER.BASE()}/api/getCode`,
      RESET_CODE: () => `${API.PERFORMER.BASE()}/api/pswdResetCode`,
    },
  },

  CLIENT: {
    BASE: () => `${API.BASE()}${process.env.NEXT_PUBLIC_CLIENT_URL}`,

    TBANK: {
      BASE: () => `${API.CLIENT.BASE()}/api/tbank`,
      INIT: () => `${API.CLIENT.TBANK.BASE()}/init`,
    },

    AUTH: {
      QUERY_CODE: () => `${API.CLIENT.BASE()}/api/getCode`,
      RESET_CODE: () => `${API.CLIENT.BASE()}/api/pswdResetCode`,
    },

    CATEGORY: {
      LIST: () => `${API.CLIENT.BASE()}/api/`,
      ITEM: (id: string | number) => `${API.CLIENT.BASE()}/api/category/${id}`,
      HISTORY: (id: string | number) =>
        `${API.CLIENT.BASE()}/api/history/${id}`,
    },

    POPULAR: () => `${API.CLIENT.BASE()}/api/pop`,

    STARS: () => `${API.CLIENT.BASE()}/api/stars`,

    BANNERS: () => `${API.CLIENT.BASE()}/api/getAllBanners`,

    POSTS: {
      LIST: () => `${API.CLIENT.BASE()}/api/posts`,

      POPULAR: () => `${API.CLIENT.BASE()}/api/popularPosts`,
    },

    IMAGE: (src: string) => `${API.CLIENT.BASE()}/api/downloadImage?key=${src}`,
  },
};
