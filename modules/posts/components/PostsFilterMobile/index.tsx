import type { PostsType } from '@posts/types';

import { SideMenuShell } from '@common/ui';
import FilterSvg from 'public/assets/svg/filter.svg';

import styles from './styles.module.scss';
import { PostsFilter, SearchPost } from '@posts/components';

type PostsFilterMobileProps = {
  initialValues: PostsType.QueryParams;
};

export const PostsFilterMobile = ({
  initialValues,
}: PostsFilterMobileProps) => {
  return (
    <SideMenuShell
      title="Фильтры"
      openBtn={(openMenu) => (
        <button className={styles.menuOpenBtn} type="button" onClick={openMenu}>
          <FilterSvg width={30} height={20} />
        </button>
      )}
    >
      {(closeMenu) => (
        <>
          <SearchPost initialValues={initialValues} />
          <PostsFilter initialValues={initialValues} onClick={closeMenu} />
        </>
      )}
    </SideMenuShell>
  );
};
