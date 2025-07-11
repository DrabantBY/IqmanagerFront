import Link from 'next/link';
import { BreadcrumbEntry } from 'store/Categories/categoriesByIdSlice';
import SvgArrowLeft from 'public/assets/redesigned/categories/arrow-left.svg';

import styles from './styles.module.scss';

interface BreadcrumbsPropsType {
  links: BreadcrumbEntry[];
}

export const Breadcrumbs = ({ links }: BreadcrumbsPropsType) => {
  return (
    <div className={styles.breadcrumbsShell}>
      {links.length === 1 ? null : <SvgArrowLeft height={16} />}

      <ul className={styles.breadcrumbsList}>
        {links.map(([label, id], index) => (
          <li key={id}>
            <Link href={`/categories/${id}`}>
              {index === links.length - 1 ? label : `${label} /`}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};
