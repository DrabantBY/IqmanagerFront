import Link from 'next/link';

import styles from './styles.module.scss';

type BreadcrumbsPropsType = {
  links: { label: string; href: string }[];
  root?: string;
  mobile?: boolean;
};

export const Breadcrumbs = ({
  links,
  root = '/categories',
  mobile = false,
}: BreadcrumbsPropsType) => {
  const routes = mobile
    ? [
        {
          label: 'Назад',
          href: links.at(-2)?.href ?? '',
        },
      ]
    : links;

  return (
    <div id="breadcrumbs" className={styles.breadcrumbsShell}>
      <ul className={styles.breadcrumbsList}>
        {routes.map(({ label, href }, index) => {
          const link = `${root}${href}`;

          return (
            <li key={index}>
              <Link href={link} scroll={false}>
                {index === routes.length - 1 ? label : `${label} /`}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
