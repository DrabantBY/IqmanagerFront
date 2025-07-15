import Link from 'next/link';

import styles from './styles.module.scss';

type BreadcrumbsPropsType = {
  links: { label: string; href: string }[];
};

export const Breadcrumbs = ({ links }: BreadcrumbsPropsType) => {
  return (
    <div className={styles.breadcrumbsShell}>
      <ul
        className={
          links.length === 1
            ? styles.breadcrumbsList
            : styles.breadcrumbsMarkerList
        }
      >
        {links.map(({ label, href }, index) => (
          <li key={index}>
            <Link href={href}>
              {index === links.length - 1 ? label : `${label} /`}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};
