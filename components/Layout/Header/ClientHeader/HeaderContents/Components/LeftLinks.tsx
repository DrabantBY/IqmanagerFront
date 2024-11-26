import clsx from 'clsx';
// import { useTranslation } from 'next-i18next';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import React, { MouseEvent, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { adminRoles } from '../../../../../../consts/adminRoles';
import { useDeviceDetect } from '../../../../../../hooks/useDeviceDetect';
import { toggleModalOn } from '../../../../../../store/Modal/modalSlice';
import { AppState } from '../../../../../../store/store';
import { useAvatarDrawerActions } from '../../../../AvatarDropdown/model/slice/avatarDrawerSlice';

const LeftLinks = () => {
  const router = useRouter();
  // const { t } = useTranslation('header');
  const userRole = useSelector((state: AppState) => state.header.data.role);
  const isAdmin =
    Array.isArray(userRole) &&
    userRole.some((role) => adminRoles.includes(role));

  const dispatch = useDispatch();
  const isMobile = useDeviceDetect();
  const { setIsDrawerOpen, setDrawerChildren } = useAvatarDrawerActions();

  const handleRequest = useCallback(
    (e: MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();
      if (isMobile) {
        setDrawerChildren('REQUEST');
        setIsDrawerOpen(true);
      } else {
        dispatch(toggleModalOn('REQUEST'));
      }
    },
    [dispatch, isMobile, setIsDrawerOpen, setDrawerChildren],
  );

  return (
    <>
      <Link href="/">
        <a className="flex shrink-0 items-center md:self-start sm:self-center cursor-pointer p-0 relative xl:w-[150px] xl:h-[38px] md:w-[89px] md:h-[22px] sm:w-[105px] sm:h-[26px] lg:w-[120px] lg:h-[30px] hover:scale-105 transition-transform duration-200">
          <Image
            priority={true}
            alt="iqmanager logo"
            layout="fill"
            src="/assets/redesigned/logo/logo.png"
          />
        </a>
      </Link>
      <nav className="flex md:items-center md:order-none sm:order-1 sm:justify-evenly  xl:text-sm  md:text-xs sm:text-sm font-medium text-iqDarkGray 2xl:gap-[80px] xl:gap-[60px] lg:gap-[48px] md:gap-[18px]">
        <Link href="/categories">
          <a
            className={clsx(
              {
                'border-opacity-100': router.asPath === '/categories',
                'border-opacity-0': router.asPath !== '/categories',
              },
              'cursor-pointer border-b-2 transition-all duration-200 hover:border-opacity-100 border-iqPurple hover:border-iqPurple hover:text-iqPurple',
            )}
          >
            Каталог
          </a>
        </Link>
        <Link href="/project-history">
          <a
            className={clsx(
              {
                'border-opacity-100': router.asPath === '/project-history',
                'border-opacity-0': router.asPath !== '/project-history',
              },
              'cursor-pointer border-b-2 transition-all duration-200 hover:border-opacity-100 border-iqPurple hover:border-iqPurple hover:text-iqPurple',
            )}
          >
            О нас
          </a>
        </Link>
        <Link href="/contacts">
          <a
            className={clsx(
              {
                'border-opacity-100': router.asPath === '/contacts',
                'border-opacity-0': router.asPath !== '/contacts',
              },
              'cursor-pointer border-b-2 transition-all duration-200 hover:border-opacity-100 border-iqPurple hover:border-iqPurple hover:text-iqPurple',
            )}
          >
            Контакты
          </a>
        </Link>
        {!isAdmin && (
          <Link href="#">
            <a
              onClick={handleRequest}
              className={clsx(
                {
                  'border-opacity-100': router.asPath === '#',
                  'border-opacity-0': router.asPath !== '#',
                },
                'cursor-pointer border-b-2 transition-all duration-200 hover:border-opacity-100 border-iqPurple hover:border-iqPurple hover:text-iqPurple',
              )}
            >
              Оставить заявку
            </a>
          </Link>
        )}
      </nav>
    </>
  );
};

export default LeftLinks;
