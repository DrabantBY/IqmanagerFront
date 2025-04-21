export interface AdminI {
  id: number;
  name: string | null;
  lastName: string | null;
  phone: string | null;
}

export interface AdminRoleI {
  id: number;
  authority: keyof typeof AdminRoleEnum;
}

export enum AdminRoleEnum {
  SUPER_ADMIN = 'Супер Админ',
  SEO = 'SEO',
  MODERATOR = 'Модератор',
  ACCOUNTANT = 'Бухгалтер',
  KATALOG = 'Конструктор каталога',
  CONTRACT = 'Ответственный по договорам',
  ORDERS = 'Ответственный по заказам',
  PATTERN = 'Ответственный по шаблонам',
  CLIENT = 'Ответственный по клиентам',
  APPLICATION = 'Ответственный по заявкам',
}

export interface ChangeAdminParams {
  adminId: number;
  rolesId: number[];
}

export interface RegisterAdminParams {
  password: string;
  roles: string[];
  username: string;
}

export interface AddAdminDataParams {
  data: {
    name: string;
    lastName: string;
    phone: string;
  };
  id: string;
}
