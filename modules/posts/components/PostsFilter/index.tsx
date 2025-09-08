import type { PostsType } from '@posts/types';

import { SideMenuShell } from '@common/ui';

import { PostsFilterForm } from './PostsFilterForm';
import FilterSvg from 'public/assets/svg/filter.svg';

import styles from './styles.module.scss';

type PostsFilterProps = {
  initialValues: PostsType.QueryParams;
  mobile: boolean;
};

export const PostsFilter = ({ initialValues, mobile }: PostsFilterProps) => {
  return mobile ? (
    <SideMenuShell
      title="Фильтры"
      openBtn={(openMenu) => (
        <button className={styles.menuOpenBtn} type="button" onClick={openMenu}>
          <FilterSvg width={30} height={20} />
        </button>
      )}
    >
      {(closeMenu) => (
        <PostsFilterForm initialValues={initialValues} onClick={closeMenu} />
      )}
    </SideMenuShell>
  ) : (
    <section className={styles.filterSection}>
      <h2 className={styles.filterTitle}>Фильтры</h2>
      <PostsFilterForm initialValues={initialValues} />
    </section>
  );
};
