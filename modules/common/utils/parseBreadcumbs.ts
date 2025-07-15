import type { BreadcrumbsType } from '@common/types';

export const parseBreadcrumbs = (
  arr: BreadcrumbsType.Item[],
): BreadcrumbsType.Data => {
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
      path: '',
      links: [],
    } as BreadcrumbsType.Data,
  );
};
