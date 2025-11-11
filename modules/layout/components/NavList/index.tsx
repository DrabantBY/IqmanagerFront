import Link from 'next/link';

import { Logo } from '@layout/components';

import styles from './styles.module.scss';

export const NavList = () => {
  return (
    <nav className={styles.navShell}>
      <ul className={styles.navList}>
        <li>
          <Link className={styles.navLink} href="/categories">
            категории
          </Link>
        </li>

        <li>
          <Link className={styles.navLink} href="/about">
            о нас
          </Link>
        </li>

        <li>
          <Link className={styles.navApplication} href="/application">
            решите за меня :)
          </Link>
        </li>

        <li className={styles.navLogo}>
          <Logo />
        </li>

        <li>
          <Link className={styles.navLink} href="/contacts">
            контакты
          </Link>
        </li>

        <li>
          <Link
            className={`roistat-phone ${styles.navLink}`}
            href="tel:+78007758566"
          >
            7 (800) 775 85 66
          </Link>
        </li>
      </ul>
    </nav>
  );
};
