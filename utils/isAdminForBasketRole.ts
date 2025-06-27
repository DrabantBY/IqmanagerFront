import { Role } from "store/HeaderData/headerSlice";


const ADMIN_ROLES_FOR_BASKET = ['SUPER_ADMIN', 'APPLICATION']


export const isAdminForBasketRole = (role: Role) => {
  if (!role) return false;
  return Array.isArray(role) && role.some(r => ADMIN_ROLES_FOR_BASKET.includes(r))
}