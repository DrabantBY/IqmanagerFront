import Link from 'next/link';
import { useSelector } from 'react-redux';
import { AppState } from '../../../../../../store/store';
import HeartIcon from 'public/assets/svg/heart.svg';
import clsx from 'clsx';
import st from './Components.module.scss';

import { Searching } from './Searching';
import { AvatarDropdown } from '../../../../AvatarDropdown/AvatarDropdown';

import { CartLink } from '@layout/components';

const RightMenuButtons = () => {
  const headerData = useSelector((state: AppState) => state.header);
  const isLoggedIn = useSelector((state: AppState) => state.header.isLoggedIn);
  const role = headerData.data.role;
  return (
    <div className="flex gap-[10px] md:gap-2 flex-wrap justify-end py-[10px] md:py-[0px]">
      <Searching />
      <CartLink />
      {isLoggedIn && role === 'ROLE_USER' && (
        <Link
          href="/office?section=favorites"
          className={clsx(
            'flex shrink-0 relative rounded-full bg-white transition-colors duration-200 items-center justify-center cursor-pointer  h-[30px] w-[30px]',
            st.link,
          )}
        >
          <HeartIcon
            className={clsx(
              'text-iqBlueColor transition-colors duration-200 shrink-0  hover:text-iqAccentColor',
              st.parent,
            )}
            width={25}
            height={25}
          />

          {headerData && headerData.data && (
            <div
              className={clsx(
                {
                  'w-auto px-1':
                    headerData &&
                    headerData.data &&
                    headerData.data.favoritesCount > 9,
                },
                'absolute flex items-center justify-center h-5 w-5 rounded-full bg-iqBlueColor text-white text-xs -right-2 top-7',
              )}
            >
              {headerData && headerData.data && headerData.data.favoritesCount}
            </div>
          )}
        </Link>
      )}

      <AvatarDropdown />
    </div>
  );
};

export default RightMenuButtons;
