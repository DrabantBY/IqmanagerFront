import type { ROLE_TYPE_ENUM } from '@common/enums';

const ADMIN_ROLES_FOR_BASKET = ['SUPER_ADMIN', 'APPLICATION'];

export const isAdminForBasketRole = (
  role: ROLE_TYPE_ENUM | ROLE_TYPE_ENUM[] | null,
) => {
  if (!role) return false;
  return (
    Array.isArray(role) && role.some((r) => ADMIN_ROLES_FOR_BASKET.includes(r))
  );
};
