import type { CommonType } from '@common/types';

export const parseHistory = (arr: [string, string][] | null) => {
  if (!arr) return null;

  return arr.reduceRight(
    (acc, [label, id]) => {
      if (label !== 'root' && label !== null && id !== null) {
        acc.path += `/${id}`;
        acc.links.push({ label, href: acc.path });
      }

      return acc;
    },
    {
      path: '',
      links: [],
    } as CommonType.Breadcrumbs,
  );
};
