import { CmsSectionsEnum } from 'store/CMS/cmsSectionsEnum';

export const ADMIN_PERMISSIONS = Object.freeze({
  SUPER_ADMIN: [
    CmsSectionsEnum.CATEGORIES,
    CmsSectionsEnum.MODERATION,
    CmsSectionsEnum.BANNERS,
    CmsSectionsEnum.POPULAR,
    CmsSectionsEnum.FEEDBACK,
    CmsSectionsEnum.TEMPLATES,
    CmsSectionsEnum.REQUESTS,
    CmsSectionsEnum.CONTRACTS,
    CmsSectionsEnum.USERS_LIST,
    CmsSectionsEnum.CLIENT_PAYMENTS,
    CmsSectionsEnum.ORDERS,
    CmsSectionsEnum.PAYMENTS_TO_PERFORMERS,
    CmsSectionsEnum.POSTS_SEO,
    CmsSectionsEnum.REGIONS,
    CmsSectionsEnum.RIGHTS_MANAGEMENT,
    CmsSectionsEnum.PROMOS,
    CmsSectionsEnum.SURVEYS,
  ],
  CATALOG: [
    CmsSectionsEnum.BANNERS,
    CmsSectionsEnum.CATEGORIES,
    CmsSectionsEnum.PROMOS,
    CmsSectionsEnum.REGIONS,
    CmsSectionsEnum.SURVEYS,
  ],
  CONTRACT: [CmsSectionsEnum.CONTRACTS],
  MODERATOR: [CmsSectionsEnum.MODERATION],
  ORDERS: [
    CmsSectionsEnum.ORDERS,
    CmsSectionsEnum.CLIENT_PAYMENTS,
    CmsSectionsEnum.PAYMENTS_TO_PERFORMERS,
  ],
  ACCOUNTANT: [
    CmsSectionsEnum.CLIENT_PAYMENTS,
    CmsSectionsEnum.PAYMENTS_TO_PERFORMERS,
  ],
  APPLICATION: [CmsSectionsEnum.REQUESTS],
  SEO: [CmsSectionsEnum.POSTS_SEO],
  CLIENT: [CmsSectionsEnum.USERS_LIST],
});
