import type { CmsSectionsEnum } from 'store/CMS/cmsSectionsEnum';

import { ADMIN_PERMISSIONS } from '@admin/const';

export const transformToPermissions = (
  roles: string[] | string | null,
): CmsSectionsEnum[] => {
  if (!roles || roles.length === 0) {
    return [];
  }

  if (!Array.isArray(roles)) {
    return ADMIN_PERMISSIONS[roles] ?? [];
  }

  return [...new Set(roles.flatMap((role) => ADMIN_PERMISSIONS[role]))];
};
