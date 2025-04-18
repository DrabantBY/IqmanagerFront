import React from 'react';
import { useDispatch } from 'react-redux';
import { toggleModalOn } from '../../../../../../store/Modal/modalSlice';
import { SearchIcon } from '../../../../../UI/Icons';

const Searching = () => {
  const dispatch = useDispatch();

  const showSearchModal = () => {
    dispatch(toggleModalOn('SEARCH'));
  };

  return (
    <>
      {/* DESKTOP SEARCH */}
      <div
        onClick={showSearchModal}
        className="group hidden relative cursor-pointer 2xl:h-10 2xl:w-10 h-9 w-9 rounded-full bg-iqBg transition-colors duration-200 items-center justify-center"
      >
        <SearchIcon
          width={20}
          height={20}
          className="stroke-[#CCCCCC] stroke-[2px] transition-colors duration-200 icon-hover"
        />
      </div>

      {/* MOBILE SEARCH */}
      <div
        onClick={showSearchModal}
        className="group relative flex cursor-pointer 2xl:h-10 2xl:w-10 h-9 w-9 rounded-full bg-iqBg transition-colors duration-200 items-center justify-center"
      >
        <SearchIcon
          width={20}
          height={20}
          className="stroke-[#CCCCCC] stroke-[2px] transition-colors duration-200 icon-hover"
        />
      </div>
    </>
  );
};

export default Searching;
