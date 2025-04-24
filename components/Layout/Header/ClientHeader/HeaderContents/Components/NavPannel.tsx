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
import OrganizationPhone from './OrganizationPhone';
import dynamic from 'next/dynamic';

const DynamicRightMenuButtons = dynamic(
  () => import('./RightMenuButtons'),
  { ssr: false }
);


const NavPannel = () => {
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
      <nav className="text-[20px] leading-[24px] text-iqBlueColor flex w-full h-full font-semibold font-interTight md:order-none sm:order-1 sm:justify-between">
        <Link
          href="/categories"
          className={clsx(
            {
              'border-opacity-100': router.asPath === '/categories',
              'border-opacity-0': router.asPath !== '/categories',
            },
            'cursor-pointer transition-all duration-200',
          )}
        >
          каталог
        </Link>
        <Link
          href="/project-history"
          className={clsx(
            {
              'border-opacity-100': router.asPath === '/project-history',
              'border-opacity-0': router.asPath !== '/project-history',
            },
            'cursor-pointer transition-all duration-200'
            )}
        >
          о нас
        </Link>
        {/* {!isAdmin && ( */}
          <Link
            href="#"
            onClick={handleRequest}
            className={clsx(
              {
                'border-opacity-100': router.asPath === '#',
                'border-opacity-0': router.asPath !== '#',
              },
              'w-[206px] h-[35px] cursor-pointer transition-all duration-200 bg-iqGreenColor w-[206px] h-[35px] flex justify-center items-center rounded-iqXL',
            )}
          >
            {"решите за меня :)"}
          </Link>
        {/* )} */}
        <Link
          href="/"
          className="flex w-[150px] h-[130px] shrink-0 items-center md:self-start sm:self-center cursor-pointer p-0 relative hover:scale-105 transition-transform duration-200"
        >
          <Image
            priority={true}
            alt="iqmanager logo"
            layout="fill"
            src="/assets/redesigned/logo/logo.png"
          />
        </Link>
        <Link
          href="/contacts"
          className={clsx(
            {
              'border-opacity-100': router.asPath === '/contacts',
              'border-opacity-0': router.asPath !== '/contacts',
            },
            'cursor-pointer transition-all duration-200',
          )}
        >
          контакты
        </Link>
        <OrganizationPhone />
        <DynamicRightMenuButtons />
      </nav>
    </>
  );
};

export default NavPannel;
