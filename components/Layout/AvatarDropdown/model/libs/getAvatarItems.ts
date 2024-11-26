import { AvatarItem } from "../../../../UI/types/avatarItem";

type getPerformerDropdownItemsType = (userDropdownTitle: string, handleLogout: () => Promise<void>) => AvatarItem[];
type getInitialDropdownItems = (
  handleLoginBtn: () => void,
  handleSignInBtn: () => void,
) => AvatarItem[];

type getClientDropdownItems = (userDropdownTitle: string, handleLogout: () => Promise<void>) => AvatarItem[];

type getAdminDropdownItems = (
  userDropdownTitle: string,
  handleLogout: () => Promise<void>,
) => AvatarItem[];


export const getInitialDropdownItems: getInitialDropdownItems = (
  handleLoginBtn,
  handleSignInBtn,
) => [
  {
    content: 'Войти',
    onClick: handleLoginBtn,
  },
  {
    content: 'Регистрация',
    onClick: handleSignInBtn,
  },
];

export const getPerformerDropdownItems: getPerformerDropdownItemsType = (
  userDropdownTitle,
  handleLogout,
) => [
  {
    content: userDropdownTitle,
  },
  {
    content: 'Личные данные',
    href: { pathname: '/office', query: { section: 'personal' } },
  },
  {
    content: 'Договоры',
    href: { pathname: '/office', query: { section: 'contracts' } },
  },
  {
    content: 'Объявления',
    href: '/office?section=advertisements',
  },
  {
    content: 'Календарь',
    href: '/office?section=calendar',
  },
  {
    content: 'Заказы',
    href: '/office?section=orders',
  },
  {
    content: 'Избранное',
    href: '/favorites',
  },
  {
    content: 'Настройки доступа',
    href: '/office?section=settings',
  },
  {
    content: 'Выйти',
    onClick: handleLogout,
  },
];

export const getClientDropdownItems: getClientDropdownItems = (userDropdownTitle, handleLogout) => ([
    {
      content: userDropdownTitle,
    },
    {
      content: 'Личные данные',
      href: '/office?section=personal',
    },
    {
      content: 'Избранное',
      href: '/office?section=favorites',
    },
    {
      content: 'Заказы',
      href: '/basket',
    },
    {
      content: 'Настройки доступа',
      href: '/office?section=settings',
    },
    {
      content: 'Выйти',
      onClick: handleLogout,
    },
  ]);

export const getAdminDropdownItems: getAdminDropdownItems = (userDropdownTitle, handleLogout) => ([
  {
    content: userDropdownTitle,
  },
  {
    content: 'Страница администратора',
    href: '/cmspage',
  },
  {
    content: 'Выйти',
    onClick: handleLogout,
  },
]);

