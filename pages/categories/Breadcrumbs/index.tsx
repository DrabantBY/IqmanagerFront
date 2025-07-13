import Link from 'next/link';
import { BreadcrumbEntry } from 'store/Categories/categoriesByIdSlice';

import styles from './styles.module.scss';

interface BreadcrumbsPropsType {
  links: BreadcrumbEntry[];
}

export const Breadcrumbs = ({ links }: BreadcrumbsPropsType) => {
  const normalData = links.toReversed().slice(2);

  return (
    <div className={styles.breadcrumbsShell}>
      <ul
        className={
          normalData.length === 1
            ? styles.breadcrumbsList
            : styles.breadcrumbsMarkerList
        }
      >
        {normalData.map(([label, id], index) => (
          <li key={id}>
            <Link href={`/categories/${id}`}>
              {index === normalData.length - 1 ? label : `${label} /`}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};
