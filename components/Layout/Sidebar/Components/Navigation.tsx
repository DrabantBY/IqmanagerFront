import {
  HeartIcon,
  HomeIcon,
  SearchIcon,
  ShoppingBagIcon,
  ViewGridIcon,
} from '@heroicons/react/outline';
import clsx from 'clsx';
import { useTranslation } from 'next-i18next';
import Link from 'next/link';
import { useRouter } from 'next/router';
import React from 'react';
import { useDispatch } from 'react-redux';
import { toggleModalOn } from '../../../../store/Modal/modalSlice';
import { toggleSidebarOff } from '../../../../store/SidebarStore/sidebarSlice';

const Navigation = () => {
  const router = useRouter();
  const { t } = useTranslation('common');
  const links: { title: string; url: string; icon: JSX.Element }[] = [
    {
      title: t('main-page'),
      icon: <HomeIcon className="h-6 w-6" />,
      url: `/`,
    },
    {
      title: t('orders'),
      icon: <ShoppingBagIcon className="h-6 w-6" />,
      url: `/basket`,
    },
    {
      title: t('favorites'),
      icon: <HeartIcon className="h-6 w-6" />,
      url: `/favorites`,
    },
    {
      title: t('categories'),
      icon: <ViewGridIcon className="h-6 w-6" />,
      url: `/categories`,
    },
  ];
  const dispatch = useDispatch();
  const closeSidebar = () => {
    dispatch(toggleSidebarOff());
  };

  const handleSearch = () => {
    dispatch(toggleSidebarOff());
    dispatch(toggleModalOn('SEARCH'));
  };
  return (
    <nav className="flex flex-col h-auto">
      <ul>
        {links.map((link) => (
          <li
            onClick={closeSidebar}
            key={`sidebar-nav-link-${link.title}`}
            className={clsx(
              { 'text-orange-600': router.asPath === link.url },
              'hover:bg-slate-50 transition-all px-4 py-[10px] mb-2 rounded-lg',
            )}
          >
            <Link
              href={link.url}
              className="flex text-base items-center space-x-3"
            >
              {link.icon}
              <span>{link.title}</span>
            </Link>
          </li>
        ))}
        <li
          onClick={handleSearch}
          className="hover:bg-slate-50 cursor-pointer transition-all px-4 py-[10px] mb-2 rounded-lg"
        >
          <div className="flex  text-base items-center space-x-3">
            <SearchIcon className="h-6 w-6" />
            <span>{t('search')}</span>
          </div>
        </li>
      </ul>
    </nav>
  );
};

export default Navigation;
