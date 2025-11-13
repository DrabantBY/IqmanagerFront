import type { CommonType } from '@common/types';

type ParseHistoryOptions = {
  pathname?: string;
  hasPosts?: boolean;
};

export const parseHistory = (
  arr: [string, string][] | null,
  { pathname = '/categories', hasPosts = false }: ParseHistoryOptions = {
    pathname: '/categories',
    hasPosts: false,
  },
) => {
  const initState: CommonType.Breadcrumbs = {
    path: '',
    links: [
      { label: 'Главная', href: '/' },
      { label: 'Популярно сейчас', href: '/categories' },
    ],
  };

  if (!arr) return initState;

  return arr.reduceRight((acc, [label, id], index) => {
    if (label !== 'root' && label !== null && id !== null) {
      acc.path += `/${id}`;
      acc.links.push({
        label,
        href:
          hasPosts && index === 0
            ? `/posts/?id=${arr[0][1]}&idParent=${arr[1][1]}&page=1`
            : `${pathname}${acc.path}`,
      });
    }
    return acc;
  }, initState);
};
