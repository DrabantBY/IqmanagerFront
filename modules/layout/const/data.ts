import { ROLE_TYPE_ENUM } from '@common/enums';

export const ROUTES = [
  { href: '/categories', label: 'Каталог' },
  { href: '/about', label: 'О нас' },
  { href: '/partners', label: 'Партнеры' },
  { href: '/clients', label: 'Клиенты' },
  { href: '/contract', label: 'Договор с заказчиком' },
  { href: '/requisites', label: 'Реквизиты' },
  { href: '/policy', label: 'Политика конфиденциальности' },
  { href: '/projects', label: 'Наши проекты' },
];

export const ROLE_LINK_LIST = {
  [ROLE_TYPE_ENUM.CUSTOMER]: [
    { href: '/office?section=personal', label: 'Данные' },
    { href: '/favorites', label: 'Избранные' },
    { href: '/orders', label: 'Заказы' },
  ],

  [ROLE_TYPE_ENUM.PERFORMER]: [
    { href: '/office?section=personal', label: 'Данные' },
    { href: '/office?section=contracts', label: 'Договоры' },
    { href: '/office?section=advertisements', label: 'Объявления' },
    { href: '/office?section=calendar', label: 'Календарь' },
    { href: '/office?section=orders', label: 'Заказы' },
  ],

  [ROLE_TYPE_ENUM.ADMIN]: [{ href: '/cmspage', label: 'Модерация' }],
};
