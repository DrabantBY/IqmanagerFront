import { upsertDialogState } from '@common/redux';
import { DIALOG_TYPE_ENUM } from '@layout/enums';

import { useAppDispatch } from 'store/store';

import SearchIcon from 'public/assets/svg/search.svg';

import styles from './styles.module.scss';

export const SearchBtn = () => {
  const dispatch = useAppDispatch();

  return (
    <button
      className={styles.searchBtn}
      type="button"
      onClick={() => dispatch(upsertDialogState(DIALOG_TYPE_ENUM.SEARCH))}
    >
      <SearchIcon width={28} height={28} />
    </button>
  );
};
