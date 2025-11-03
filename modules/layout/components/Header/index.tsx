import { MobList, NavList } from '@layout/components';

import styles from './styles.module.scss';

export const Header = () => {
  return (
    <header>
      <div className="__container">
        <div className={styles.headerShell}>
          <MobList menu={[]} />
          <NavList />
        </div>
      </div>
    </header>
  );
};
