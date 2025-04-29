import React from 'react';
import Link from 'next/link';
import { useDispatch, useSelector } from 'react-redux';
import { AppState } from '../../../store/store';

import {
  SearchIcon,
  ShoppingBagIcon,
  HomeIcon,
  ViewGridIcon,
} from '@heroicons/react/outline';
import { useRouter } from 'next/router';
import { toggleModalOff, toggleModalOn } from '../../../store/Modal/modalSlice';
import clsx from 'clsx';

// Mobile menu only show on screen sizes < md
const MobileBottomMenu = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const currentUrl = router.asPath;
  const modal = useSelector((state: AppState) => state.modal);
  const searchModalOpen = modal.content === 'SEARCH';
  const handleSearchIconClick = () => {
    if (searchModalOpen) {
      dispatch(toggleModalOff());
    } else {
      dispatch(toggleModalOn('SEARCH'));
    }
  };

  const buttons = [
    {
      link: '/',
      onClick: null,
      icon: (
        <HomeIcon
          className={clsx(
            {
              'text-indigo-800': currentUrl === '/',
              'text-slate-800': currentUrl !== '/',
            },
            'h-8 w-8',
          )}
        />
      ),
    },
    {
      link: '/categories',
      onClick: null,
      icon: (
        <ViewGridIcon
          className={clsx(
            {
              'text-indigo-800': currentUrl.startsWith('/categories'),
              'text-slate-800': !currentUrl.startsWith('/categories'),
            },
            'h-8 w-8',
          )}
        />
      ),
    },
    {
      link: null,
      onClick: handleSearchIconClick,
      icon: (
        <SearchIcon
          className={clsx(
            {
              'text-indigo-800': searchModalOpen,
              'text-slate-800': !searchModalOpen,
            },
            'h-8 w-8',
          )}
        />
      ),
    },
    {
      link: '/basket',
      onClick: null,
      icon: (
        <ShoppingBagIcon
          className={clsx(
            {
              'text-indigo-800': currentUrl === '/basket',
              'text-slate-800': currentUrl !== '/basket',
            },
            'h-8 w-8',
          )}
        />
      ),
    },
  ];

  return (
    <div className="z-20 md:hidden bg-slate-50 w-full h-16 bottom-0 fixed flex px-6 items-center justify-center mx-auto">
      <div className="max-w-sm w-full flex justify-between my-1">
        {buttons.map((button, index) => {
          if (button.link) {
            return (
              <Link
                key={`bottom-menu-btn-${index}`}
                href={button.link}
                className="h-full p-2 w-auto shrink-0 hover:bg-slate-300 rounded-lg  cursor-pointer flex flex-col justify-center items-center  overflow-hidden"
              >
                {button.icon}
              </Link>
            );
          }
          return (
            <div
              key={`bottom-menu-btn-${index}`}
              onClick={button.onClick ?? undefined}
              className="h-full p-2 w-auto shrink-0 hover:bg-slate-300 rounded-lg cursor-pointer flex flex-col justify-center items-center overflow-hidden"
            >
              {button.icon}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MobileBottomMenu;
