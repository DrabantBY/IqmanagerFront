import type { ORDER_STATUS_ENUM } from '@orders/enums';

import { memo } from 'react';

import { Aside, SideMenuShell } from '@common/ui';
import { useScreenSize } from '@common/hooks';

import { FilterList } from '@orders/components';

import FilterSvg from 'public/assets/svg/filter.svg';

import styles from './styles.module.scss';

type OrderFilterProps = {
  status?: ORDER_STATUS_ENUM;
};

export const OrderFilter = memo(({ status }: OrderFilterProps) => {
  const mobile = useScreenSize();

  return mobile ? (
    <SideMenuShell
      title="Фильтры"
      openBtn={(openMenu) => (
        <button className={styles.menuOpenBtn} type="button" onClick={openMenu}>
          <FilterSvg width={30} height={20} />
        </button>
      )}
    >
      {(closeMenu) => <FilterList status={status} callback={closeMenu} />}
    </SideMenuShell>
  ) : (
    <Aside>
      <FilterList status={status} />
    </Aside>
  );
});
