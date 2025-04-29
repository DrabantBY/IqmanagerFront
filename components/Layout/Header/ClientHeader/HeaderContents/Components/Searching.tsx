import React from 'react';
import { toggleModalOn } from '../../../../../../store/Modal/modalSlice';
import { SearchIcon } from '../../../../../UI/Icons';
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
          'text-[#0F18A7]  bg-white hidden relative cursor-pointer 2xl:h-10 2xl:w-10 h-9 w-9 rounded-full transition-colors duration-200 items-center justify-center',
          st.link
        )}
      >
        <SearchIcon
          width={20}
          height={20}
          className={clsx('stroke-[#0F18A7] stroke-[2px] transition-colors duration-200', st.parentSearch)}
        />
      </div>

      {/* MOBILE SEARCH */}
      <div
        onClick={showSearchModal}
        className={clsx(
          'text-[#0F18A7] group relative flex cursor-pointer 2xl:h-10 2xl:w-10 h-9 w-9 rounded-full bg-white transition-colors duration-200 items-center justify-center',
          st.link
        )}
      >
        <SearchIcon
          width={20}
          height={20}
          className={clsx('stroke-[#0F18A7] stroke-[2px] transition-colors duration-200', st.parentSearch)}
        />
      </div>
    </>
  );
};

export default Searching;
