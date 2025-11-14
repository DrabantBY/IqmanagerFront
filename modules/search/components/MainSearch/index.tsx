import Link from 'next/link';

import { memo } from 'react';

import { InputField, NoData } from '@common/components';

import { useMainSearch } from '@search/hooks';
import { SearchList } from '@search/components';

import styles from './styles.module.scss';

type MainSearchProps = {
  callback: () => void;
};

export const MainSearch = memo(({ callback }: MainSearchProps) => {
  const { posts, totalCount, value, onInput } = useMainSearch();

  return (
    <div>
      <InputField
        type="search"
        name="search"
        placeholder="Искать..."
        value={value}
        onInput={onInput}
      />

      {totalCount > 0 ? (
        <div className={styles.searchCount}>
          Найдено: {totalCount}
          {totalCount > 5 ? (
            <Link
              onClick={callback}
              className={styles.searchLink}
              href={{ pathname: '/search', query: { q: value } }}
            >
              cмотреть все
            </Link>
          ) : null}
        </div>
      ) : null}

      <SearchList posts={posts} onClick={callback} />

      {totalCount === 0 ? <NoData title="Тут ничего нет" /> : null}
    </div>
  );
});
