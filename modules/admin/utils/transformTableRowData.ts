import type { AdminTypes } from '@admin/types';

export const transformTableRowData = (data: AdminTypes.PopularPost[]) => {
  return data.reduce<Array<{ id: number; values: (string | number)[] }>>(
    (acc, item) => {
      acc.push({ id: item.id, values: Object.values(item) });
      return acc;
    },
    [],
  );
};
