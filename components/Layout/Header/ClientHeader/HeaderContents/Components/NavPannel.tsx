import clsx from 'clsx';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';

import OrganizationPhone from './OrganizationPhone';
import dynamic from 'next/dynamic';
import { ApplicationBtn } from '@common/ui';

const DynamicRightMenuButtons = dynamic(() => import('./RightMenuButtons'), {
  ssr: false,
});

const NavPannel = () => {
  const router = useRouter();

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
        href="/about"
        className={clsx(
          {
            'border-opacity-100': router.asPath === '/about',
            'border-opacity-0': router.asPath !== '/about',
          },
          'cursor-pointer transition-all duration-200  hover:text-iqAccentColor',
        )}
      >
        О нас
      </Link>

      <ApplicationBtn
        className="w-[150px] h-[25px] lg:w-[206px] lg:h-[35px] cursor-pointer transition-all duration-200 bg-iqGreenColor hover:bg-iqBlueColor hover:text-iqAccentColor text-iqBlueColor flex justify-center items-center rounded-iqXL"
        type="REQUEST"
        label="решите за меня :)"
      />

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
