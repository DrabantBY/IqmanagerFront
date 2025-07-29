import clsx from 'clsx';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useDispatch, useSelector } from 'react-redux';
import { AppState } from '../../../../../../store/store';
import { useDeviceDetect } from '../../../../../../hooks/useDeviceDetect';
import { useAvatarDrawerActions } from '../../../../AvatarDropdown/model/slice/avatarDrawerSlice';
import { toggleModalOn } from '../../../../../../store/Modal/modalSlice';
import OrganizationPhone from './OrganizationPhone';
import dynamic from 'next/dynamic';
import { adminRoles } from '../../../../../../consts/adminRoles';
import type { MouseEvent } from 'react';

const DynamicRightMenuButtons = dynamic(() => import('./RightMenuButtons'), {
  ssr: false,
});

const NavPannel = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const userRole = useSelector((state: AppState) => state.header.data.role);
  const isMobile = useDeviceDetect();
  const { setIsDrawerOpen, setDrawerChildren } = useAvatarDrawerActions();

  const isAdmin =
    Array.isArray(userRole) &&
    userRole.some((role) => adminRoles.includes(role));

  const handleRequest = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (isMobile) {
      setDrawerChildren('REQUEST');
      setIsDrawerOpen(true);
    } else {
      dispatch(toggleModalOn('REQUEST'));
    }
  };

  return (
    <nav className="text-[15px] xl:text-[20px] xl:leading-[24px] text-iqBlueColor duration-300  font-semibold font-interTight  flex w-full h-full md:order-none sm:order-1 sm:justify-between">
      <Link
        href="/categories"
        className={clsx(
          {
            'border-opacity-100': router.asPath === '/categories',
            'border-opacity-0': router.asPath !== '/categories',
          },
          'cursor-pointer transition-all duration-200 hover:text-iqAccentColor',
        )}
      >
        Катeгории
      </Link>

      <Link
        href="/project-history"
        className={clsx(
          {
            'border-opacity-100': router.asPath === '/project-history',
            'border-opacity-0': router.asPath !== '/project-history',
          },
          'cursor-pointer transition-all duration-200  hover:text-iqAccentColor',
        )}
      >
        О нас
      </Link>

      {/* Заменяем Link на кнопку, чтобы избежать некорректного href="#" */}
      <button
        onClick={handleRequest}
        className={clsx(
          'w-[150px] h-[25px] lg:w-[206px] lg:h-[35px] cursor-pointer transition-all duration-200 bg-iqGreenColor hover:bg-iqBlueColor hover:text-iqAccentColor text-iqBlueColor flex justify-center items-center rounded-iqXL',
        )}
      >
        решите за меня :)
      </button>

      <Link
        href="/"
        className="flex w-[150px] h-[130px] shrink-0 items-center md:self-start sm:self-center cursor-pointer p-0 relative hover:scale-105 transition-transform duration-200"
      >
        <Image
          priority
          alt="iqmanager logo"
          fill
          src="/assets/redesigned/logo/logo.png"
          sizes="150px"
        />
      </Link>

      <Link
        href="/contacts"
        className={clsx(
          {
            'border-opacity-100': router.asPath === '/contacts',
            'border-opacity-0': router.asPath !== '/contacts',
          },
          'cursor-pointer transition-all duration-200  hover:text-iqAccentColor',
        )}
      >
        Контакты
      </Link>

      <OrganizationPhone />
      <DynamicRightMenuButtons />
    </nav>
  );
};

export default NavPannel;
