import type { SearchType } from '@search/types';

import { SideMenuShell } from '@common/ui';
import { SearchFilter } from '@search/components';

import FilterSvg from 'public/assets/svg/filter.svg';

import styles from './styles.module.scss';

type PostsFilterMobileProps = {
  initialValues: SearchType.Params;
};

export const SearchFilterMobile = ({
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
        <SearchFilter initialValues={initialValues} onClick={closeMenu} />
      )}
    </SideMenuShell>
  );
};
