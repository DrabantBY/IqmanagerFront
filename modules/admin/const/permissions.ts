import { CmsSectionsEnum } from 'store/CMS/cmsSectionsEnum';

export const ADMIN_PERMISSIONS = Object.freeze({
  SUPER_ADMIN: [
    CmsSectionsEnum.POSTS,
    CmsSectionsEnum.CATEGORIES,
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
  MODERATOR: [CmsSectionsEnum.POSTS],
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
