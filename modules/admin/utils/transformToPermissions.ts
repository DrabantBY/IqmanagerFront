import type { CmsSectionsEnum } from 'store/CMS/cmsSectionsEnum';

import { ROLE_TYPE_ENUM } from '@common/enums';

import { ADMIN_PERMISSIONS } from '@admin/const';

export const transformToPermissions = (
  arr: ROLE_TYPE_ENUM | ROLE_TYPE_ENUM[] | null,
): CmsSectionsEnum[] => {
  return !Array.isArray(arr) || arr.length === 0
    ? []
    : [...new Set(arr.flatMap((item) => ADMIN_PERMISSIONS[item]))];
};
