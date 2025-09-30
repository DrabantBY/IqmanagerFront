import LogoIcon from 'public/assets/svg/logo_new.svg';
import Link from 'next/link';

import { useAvatarDrawerActions } from '../../../../AvatarDropdown/model/slice/avatarDrawerSlice';

import { MobileMenu } from '@common/ui';
import RightMenuButtons from './RightMenuButtons';
import { useGetHomeCategoriesQuery } from 'store/api/categoriesApi';

const MobileHeader = () => {
  const { setIsDrawerOpen, setDrawerChildren } = useAvatarDrawerActions();

  const { data } = useGetHomeCategoriesQuery();

  const handleRequest = () => {
    setDrawerChildren('REQUEST');
    setIsDrawerOpen(true);
  };

  return (
    <div className="grid grid-cols-[1fr_auto_1fr] items-start w-full h-full md:hidden bg-white z-50 pt-[20px] font-semibold font-interTight">
      <MobileMenu handler={handleRequest} menu={data ?? []} />

      <Link
        href="/"
        className="flex w-[150px] h-[130px] shrink-0 items-center p-0 relative hover:scale-105 transition-transform duration-200 text-iqBlueColor"
      >
        <LogoIcon width={120} height={100} />
      </Link>

      <RightMenuButtons />
    </div>
  );
};

export default MobileHeader;
