import type { PostsType } from '@posts/types';

import { memo } from 'react';

import { InputField } from '@common/components';
import { useSearchPost } from '@posts/hooks';

import styles from './styles.module.scss';

type SearchPostProps = {
  initialValues: PostsType.QueryParams;
};

export const SearchPost = memo(({ initialValues }: SearchPostProps) => {
  const { value, handleOnInput } = useSearchPost(initialValues.search);

  return (
    <label className={styles.searchPostLabel}>
      <InputField
        type="search"
        inputMode="search"
        name="search"
        placeholder="Найти"
        value={value}
        onInput={(e) => handleOnInput(e, initialValues)}
      />
    </label>
  );
});
