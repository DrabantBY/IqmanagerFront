import React from 'react';
import { toggleModalOn } from '../../../../../../store/Modal/modalSlice';
import SearchIcon from 'public/assets/svg/search.svg';
import { useAppDispatch } from '../../../../../../store/store';

export const Searching = () => {
  const dispatch = useAppDispatch();

  const showSearchModal = () => {
    dispatch(toggleModalOn('SEARCH'));
  };

  return (
    <div onClick={showSearchModal}>
      <SearchIcon width={28} height={28} />
    </div>
  );
};
