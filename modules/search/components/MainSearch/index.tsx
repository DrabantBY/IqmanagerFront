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
  const { posts, total, value, onInput } = useMainSearch();

  return (
    <div>
      <InputField
        type="search"
        name="search"
        placeholder="Искать..."
        value={value}
        onInput={onInput}
      />

      {total > 0 ? (
        <div className={styles.searchCount}>
          Найдено: {total}
          {total > 5 ? (
            <Link
              onClick={callback}
              className={styles.searchLink}
              href={{ pathname: '/search', query: { request: value, page: 1 } }}
            >
              cмотреть все
            </Link>
          ) : null}
        </div>
      ) : null}

      {total === 0 ? (
        <NoData title="Тут ничего нет" />
      ) : (
        <SearchList posts={posts} onClick={callback} />
      )}
    </div>
  );
});
