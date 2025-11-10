import Link from 'next/link';

import LogoIcon from 'public/assets/svg/logo.svg';

import styles from './styles.module.scss';

type LogoProps = {
  className?: string;
  href?: string;
};

export const Logo = ({
  className = styles.logoLink,
  href = '/',
}: LogoProps) => {
  return (
    <Link className={className} href={href}>
      <LogoIcon width={130} height={138} />
    </Link>
  );
};
