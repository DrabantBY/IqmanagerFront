import React from 'react';
import { useDispatch } from 'react-redux';
// import { useTranslation } from 'next-i18next';
import { toggleModalOn } from '../../../../../../store/Modal/modalSlice';
import clsx from 'clsx';
import st from './Components.module.scss';
import { SearchIcon } from '../../../../../UI/Icons';

// interface Props {
//   searchInput: string;
// }

const Searching = () => {
  const dispatch = useDispatch();
  // const { t } = useTranslation('header');
  const showSearchModal = () => {
    dispatch(toggleModalOn('SEARCH'));
  };

  return (
    <>
      {/* DESKTOP SEARCH */}
      {
        <div
          onClick={showSearchModal}
          className={clsx(
            'hidden relative cursor-pointer 2xl:h-10 2xl:w-10 h-9 w-9 rounded-full bg-iqBg transition-colors duration-200 items-center justify-center',
            st.link,
          )}
        >
          {/* <SearchIcon className="w-8 h-8 p-[2px] text-glow-yellow" /> */}
          <SearchIcon
            width={20}
            height={20}
            className={clsx(
              'stroke-[#CCCCCC] stroke-[2px] transition-colors duration-200 shrink-0',
              st.parentSearch,
            )}
          />
        </div>
      }
      <div
        onClick={showSearchModal}
        className={clsx(
          'relative flex cursor-pointer 2xl:h-10 2xl:w-10 h-9 w-9 rounded-full bg-iqBg transition-colors duration-200 items-center justify-center',
          st.link,
        )}
      >
        <SearchIcon
          width={20}
          height={20}
          className={clsx(
            'stroke-[#CCCCCC] stroke-[2px] transition-colors duration-200',
            st.parentSearch,
          )}
        />
        {/* <SearchIcon className="absolute left-3 shrink-0 opacity-50 w-6 h-6" />
        <input
          className="pl-10 pr-3 pointer-events-none text-sm bg-iqBg w-full h-full transition-colors"
          placeholder={t('search') + '...'}
          value={searchInput}
          disabled={true}
        /> */}
      </div>
    </>
  );
};

export default Searching;
