import type { CategoriesType } from '@categories/types';

export const parseBreadcrumbs = (
  arr: CategoriesType.BreadcrumbSrc[],
): CategoriesType.BreadcrumbsData => {
  return arr.reduceRight(
    (acc, [label, id]) => {
      if (label !== 'root' && label !== null && id !== null) {
        acc.title += acc.title === '' ? label : ` / ${label}`;
        acc.path += `/${id}`;
        acc.links.push({ label, href: acc.path });
      }

      return acc;
    },
    {
      title: '',
      path: '/categories',
      links: [],
    } as CategoriesType.BreadcrumbsData,
  );
};
