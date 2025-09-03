import {
  HeartIcon,
  HomeIcon,
  SearchIcon,
  ShoppingBagIcon,
  ViewGridIcon,
} from '@heroicons/react/outline';
import clsx from 'clsx';

import Link from 'next/link';
import { useRouter } from 'next/router';
import type { JSX } from 'react';
import { useDispatch } from 'react-redux';
import { toggleModalOn } from '../../../../store/Modal/modalSlice';
import { toggleSidebarOff } from '../../../../store/SidebarStore/sidebarSlice';

const Navigation = () => {
  const router = useRouter();

  const links: { title: string; url: string; icon: JSX.Element }[] = [
    {
      title: 'Главная',
      icon: <HomeIcon className="h-6 w-6" />,
      url: `/`,
    },
    {
      title: 'Заказы',
      icon: <ShoppingBagIcon className="h-6 w-6" />,
      url: `/basket`,
    },
    {
      title: 'Избранное',
      icon: <HeartIcon className="h-6 w-6" />,
      url: `/favorites`,
    },
    {
      title: 'Категории',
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
            <span>Поиск</span>
          </div>
        </li>
      </ul>
    </nav>
  );
};

export default Navigation;
