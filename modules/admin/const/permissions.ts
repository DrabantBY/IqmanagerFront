import { CmsSectionsEnum } from 'store/CMS/cmsSectionsEnum';

import { ROLE_TYPE_ENUM } from '@common/enums';

export const ADMIN_PERMISSIONS = Object.freeze({
  [ROLE_TYPE_ENUM.CONTRACT]: [CmsSectionsEnum.CONTRACTS],
  [ROLE_TYPE_ENUM.MODERATOR]: [CmsSectionsEnum.POSTS],
  [ROLE_TYPE_ENUM.APPLICATION]: [CmsSectionsEnum.REQUESTS],
  [ROLE_TYPE_ENUM.SEO]: [CmsSectionsEnum.POSTS_SEO],
  [ROLE_TYPE_ENUM.CLIENT]: [CmsSectionsEnum.USERS_LIST],
  [ROLE_TYPE_ENUM.ACCOUNTANT]: [
    CmsSectionsEnum.CLIENT_PAYMENTS,
    CmsSectionsEnum.PAYMENTS_TO_PERFORMERS,
  ],
  [ROLE_TYPE_ENUM.ORDERS]: [
    CmsSectionsEnum.ORDERS,
    CmsSectionsEnum.CLIENT_PAYMENTS,
    CmsSectionsEnum.PAYMENTS_TO_PERFORMERS,
  ],
  [ROLE_TYPE_ENUM.CATALOG]: [
    CmsSectionsEnum.BANNERS,
    CmsSectionsEnum.CATEGORIES,
    CmsSectionsEnum.PROMOS,
    CmsSectionsEnum.REGIONS,
    CmsSectionsEnum.SURVEYS,
    CmsSectionsEnum.PROJECTS,
  ],
  [ROLE_TYPE_ENUM.SUPER]: [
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
    CmsSectionsEnum.PROJECTS,
  ],
});
