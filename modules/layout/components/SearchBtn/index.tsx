import { useAppDispatch } from 'store/store';
import { toggleModalOn } from 'store/Modal/modalSlice';

import SearchIcon from 'public/assets/svg/search.svg';

import styles from './styles.module.scss';

export const SearchBtn = () => {
  const dispatch = useAppDispatch();

  return (
    <button
      className={styles.searchBtn}
      type="button"
      onClick={() => dispatch(toggleModalOn('SEARCH'))}
    >
      <SearchIcon width={28} height={28} />
    </button>
  );
};
