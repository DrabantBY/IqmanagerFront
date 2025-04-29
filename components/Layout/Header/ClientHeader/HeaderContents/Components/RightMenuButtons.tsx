import Link from 'next/link';
import { useSelector } from 'react-redux';
import { AppState } from '../../../../../../store/store';
import { HeartIcon, ShoppingCart } from '../../../../../UI/Icons';
import clsx from 'clsx';
import st from './Components.module.scss';

import Searching from './Searching';
import { AvatarDropdown } from '../../../../AvatarDropdown/AvatarDropdown';

const RightMenuButtons = () => {
  const headerData = useSelector((state: AppState) => state.header);
  const isLoggedIn = useSelector((state: AppState) => state.header.isLoggedIn);
  const role = headerData.data.role;
  return (
    <div className="flex gap-2">
      <Searching />
      {isLoggedIn && role === 'ROLE_USER' && (
        <Link
          href="/office?section=favorites"
          className={clsx(
            'flex shrink-0 relative rounded-full bg-white transition-colors duration-200 items-center justify-center cursor-pointer 2xl:h-10 2xl:w-10 h-9 w-9',
            st.link,
          )}
        >
          <HeartIcon
            className={clsx(
              'stroke-[#0F18A7] stroke-[2px] transition-colors duration-200 shrink-0',
              st.parent,
            )}
            width={20}
            height={20}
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
                'absolute flex items-center justify-center h-5 w-5 rounded-full bg-slate-800 text-slate-50 text-xs -right-2 top-7',
              )}
            >
              {headerData && headerData.data && headerData.data.favoritesCount}
            </div>
          )}
        </Link>
      )}
      {isLoggedIn && role === 'ROLE_USER' && (
        <Link
          href="/basket"
          className={clsx(
            'flex shrink-0 relative rounded-full bg-white transition-colors duration-200 items-center justify-center cursor-pointer 2xl:h-10 2xl:w-10 h-9 w-9',
            st.link,
          )}
        >
          <ShoppingCart
            className={clsx(
              'stroke-[#0F18A7] stroke-[2px] transition-colors duration-200 shrink-0',
              st.parentCart,
            )}
            width={20}
            height={20}
          />
          {headerData && headerData.data && (
            <div
              className={clsx(
                {
                  'w-auto px-1':
                    headerData &&
                    headerData.data &&
                    headerData.data.basketCount > 9,
                },
                'absolute flex items-center justify-center h-5 w-5 rounded-full bg-slate-800 text-slate-50 text-xs -right-2 top-7',
              )}
            >
              {headerData && headerData.data && headerData.data.basketCount}
            </div>
          )}
        </Link>
      )}
      <AvatarDropdown />
    </div>
  );
};

export default RightMenuButtons;
