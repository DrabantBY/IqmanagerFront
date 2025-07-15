import Link from 'next/link';

import styles from './styles.module.scss';

type BreadcrumbsPropsType = {
  root?: string;
  links: { label: string; href: string }[];
};

export const Breadcrumbs = ({
  root = '/categories',
  links,
}: BreadcrumbsPropsType) => {
  return (
    <div className={styles.breadcrumbsShell}>
      <ul
        className={
          links.length === 1
            ? styles.breadcrumbsList
            : styles.breadcrumbsMarkerList
        }
      >
        {links.map(({ label, href }, index) => {
          const link = `${root}${href}`;

          return (
            <li key={index}>
              <Link href={link}>
                {index === links.length - 1 ? label : `${label} /`}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
