import Link from 'next/link';

import styles from './styles.module.scss';

type BreadcrumbsProps = {
  links: { label: string; href: string }[];
  root?: string;
  mobile?: boolean;
  hasPosts?: boolean;
};

export const Breadcrumbs = ({ links, mobile = false }: BreadcrumbsProps) => {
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
        {routes.map(({ label, href }, index) => (
          <li key={index}>
            <Link href={href} scroll={false}>
              {index === routes.length - 1 ? label : `${label} /`}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};
