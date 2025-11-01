import React from 'react';
import { toggleModalOn } from '../../../../../../store/Modal/modalSlice';
import SearchIcon from 'public/assets/svg/search.svg';
import { useAppDispatch } from '../../../../../../store/store';
import clsx from 'clsx';
import st from './Components.module.scss';

const Searching = () => {
  const dispatch = useAppDispatch();

  const showSearchModal = () => {
    dispatch(toggleModalOn('SEARCH'));
  };

  return (
    <>
      {/* DESKTOP SEARCH */}
      <div
        onClick={showSearchModal}
        className={clsx(
          'text-[#0F18A7]  bg-white hidden relative cursor-pointer  h-[30px] w-[30px] transition-colors duration-200 items-center justify-center',
          st.link,
        )}
      >
        <SearchIcon
          width={25}
          height={25}
          className={clsx(
            'text-iqBlueColor  hover:text-iqAccentColor transition-colors duration-200',
            st.parentSearch,
          )}
        />
      </div>

      {/* MOBILE SEARCH */}
      <div
        onClick={showSearchModal}
        className={clsx(
          'text-[#0F18A7] group relative flex cursor-pointer h-[30px] w-[30px] rounded-full bg-white transition-colors duration-200 items-center justify-center',
          st.link,
        )}
      >
        <SearchIcon
          width={25}
          height={25}
          className={clsx(
            'text-iqBlueColor  hover:text-iqAccentColor transition-colors duration-200',
            st.parentSearch,
          )}
        />
      </div>
    </>
  );
};

export default Searching;
