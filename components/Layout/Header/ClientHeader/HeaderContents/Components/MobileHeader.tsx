'use client';

import Image from 'next/image';
import Link from 'next/link';
import dynamic from 'next/dynamic';

import { useAvatarDrawerActions } from '../../../../AvatarDropdown/model/slice/avatarDrawerSlice';

import { MobileMenu } from '@common/ui';

const DynamicRightMenuButtons = dynamic(() => import('./RightMenuButtons'), {
  ssr: false,
});

const MobileHeader = () => {
  const { setIsDrawerOpen, setDrawerChildren } = useAvatarDrawerActions();

  const handleRequest = () => {
    setDrawerChildren('REQUEST');
    setIsDrawerOpen(true);
  };

  return (
    <div className="flex gap-[20px] justify-between items-start w-full h-full md:hidden bg-white z-50 pt-[20px] font-semibold font-interTight">
      <MobileMenu handler={handleRequest} />

      <Link
        href="/"
        className="flex w-[150px] h-[130px] shrink-0 items-center p-0 relative hover:scale-105 transition-transform duration-200"
      >
        <Image
          priority
          alt="iqmanager logo"
          fill
          src="/assets/redesigned/logo/logo.png"
          sizes="150px"
        />
      </Link>

      <div className="flex">
        <DynamicRightMenuButtons />
      </div>
    </div>
  );
};

export default MobileHeader;
