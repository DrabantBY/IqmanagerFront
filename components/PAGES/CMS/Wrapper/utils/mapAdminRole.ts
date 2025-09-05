import { CmsSectionsEnum } from 'store/CMS/cmsSectionsEnum';

const roleToSectionMap = {
  SUPER_ADMIN: [
    CmsSectionsEnum.CATEGORIES,
    CmsSectionsEnum.TEMPLATES,
    CmsSectionsEnum.REQUESTS,
    CmsSectionsEnum.CONTRACTS,
    CmsSectionsEnum.USERS_LIST,
    CmsSectionsEnum.MODERATION,
    CmsSectionsEnum.CLIENT_PAYMENTS,
    CmsSectionsEnum.ORDERS,
    CmsSectionsEnum.PAYMENTS_TO_PERFORMERS,
    CmsSectionsEnum.POSTS_SEO,
    CmsSectionsEnum.REGIONS,
    CmsSectionsEnum.RIGHTS_MANAGEMENT,
    CmsSectionsEnum.PROMOS,
    CmsSectionsEnum.BANNERS,
    CmsSectionsEnum.SURVEYS,
    CmsSectionsEnum.POPULAR,
    CmsSectionsEnum.FEEDBACK,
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
};

export const mapRoleToAdminSections = (roles: string[]) => {
  if (!roles || roles.length === 0) {
    return [];
  }

  const sections = new Set<CmsSectionsEnum>();

  if (roles.includes('SUPER_ADMIN')) {
    return roleToSectionMap.SUPER_ADMIN;
  }

  for (const role of roles) {
    const roleSections = roleToSectionMap[role];
    if (roleSections) {
      roleSections.forEach((section) => sections.add(section));
    }
  }

  return Array.from(sections);
};
