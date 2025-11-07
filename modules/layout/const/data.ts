import { ROLE_TYPE_ENUM } from '@common/enums';

export const ROUTES = [
  { href: '/categories', label: 'Каталог' },
  { href: '/about', label: 'О нас' },
  { href: '/partners', label: 'Партнеры' },
  { href: '/clients', label: 'Клиенты' },
  { href: '/policy', label: 'Политика конфиденциальности' },
  { href: '/requisites', label: 'Реквизиты' },
  { href: '/contract', label: 'Договор с заказчиком' },
];

export const ROLE_LINK_LIST = {
  [ROLE_TYPE_ENUM.CUSTOMER]: [
    { href: '/office?section=personal', label: 'Данные' },
    { href: '/orders', label: 'Ваши заказы' },
    { href: '/office?section=settings', label: 'Настройки' },
  ],

  [ROLE_TYPE_ENUM.PERFORMER]: [
    { href: '/office?section=personal', label: 'Данные' },
    { href: '/office?section=contracts', label: 'Договоры' },
    { href: '/office?section=advertisements', label: 'Объявления' },
    { href: '/office?section=calendar', label: 'Календарь' },
    { href: '/office?section=orders', label: 'Заказы' },
    { href: '/office?section=settings', label: 'Настройки' },
  ],

  [ROLE_TYPE_ENUM.ADMIN]: [{ href: '/cmspage', label: 'Модерация' }],
};
